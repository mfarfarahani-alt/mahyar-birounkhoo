#!/usr/bin/env bash
set -Eeuo pipefail

APP_ROOT="/home/mahyarbi/mahyar-birounkhoo"
INBOX="$APP_ROOT"
ARCHIVE_DIR="$APP_ROOT/.deploy-archive"
WORK_DIR="$APP_ROOT/.deploy-work"
LOCK_FILE="$APP_ROOT/.deploy-worker.lock"
STATE_FILE="$APP_ROOT/.deploy-last-release"

mkdir -p "$ARCHIVE_DIR" "$WORK_DIR"
exec 9>"$LOCK_FILE"
flock -n 9 || { echo "Another deployment worker is running."; exit 1; }

for tool in tar gzip cp mv find grep cat sed sha256sum awk sort head cut; do
  command -v "$tool" >/dev/null 2>&1 || { echo "ERROR: required command not found: $tool"; exit 1; }
done

# Reassemble a chunked release only after the final manifest has arrived.
# The workflow uploads the worker first, then all chunks, and the manifest last.
MANIFEST="$(find "$INBOX" -maxdepth 1 -type f -name 'release-*.tar.gz.manifest' -printf '%T@ %p\\n' | sort -nr | head -n 1 | cut -d' ' -f2-)"
if [[ -n "${MANIFEST:-}" ]]; then
  RELEASE="$(sed -n 's/^RELEASE=//p' "$MANIFEST" | head -n 1)"
  PARTS="$(sed -n 's/^PARTS=//p' "$MANIFEST" | head -n 1)"
  EXPECTED_SHA="$(sed -n 's/^SHA256=//p' "$MANIFEST" | head -n 1)"
  if [[ ! "$RELEASE" =~ ^release-[A-Fa-f0-9]+\\.tar\\.gz$ ]] ||
     [[ ! "$PARTS" =~ ^[1-9][0-9]{0,2}$ ]] ||
     [[ ! "$EXPECTED_SHA" =~ ^[A-Fa-f0-9]{64}$ ]]; then
    echo "ERROR: invalid chunk manifest: $(basename "$MANIFEST")"
    exit 1
  fi

  ASSEMBLED="$WORK_DIR/$RELEASE.assembling.$"
  : > "$ASSEMBLED"
  for ((i=0; i<PARTS; i++)); do
    printf -v PART_SUFFIX '%03d' "$i"
    PART="$INBOX/$RELEASE.part.$PART_SUFFIX"
    if [[ ! -s "$PART" ]]; then
      rm -f "$ASSEMBLED"
      echo "Waiting for release chunk $((i + 1))/$PARTS: $(basename "$PART")"
      exit 1
    fi
    cat -- "$PART" >> "$ASSEMBLED"
  done

  ACTUAL_SHA="$(sha256sum "$ASSEMBLED" | awk '{print $1}')"
  if [[ "$ACTUAL_SHA" != "$EXPECTED_SHA" ]]; then
    rm -f "$ASSEMBLED"
    echo "ERROR: assembled release checksum mismatch; no live files changed."
    exit 1
  fi

  mv -f -- "$ASSEMBLED" "$INBOX/$RELEASE"
  for ((i=0; i<PARTS; i++)); do
    printf -v PART_SUFFIX '%03d' "$i"
    rm -f -- "$INBOX/$RELEASE.part.$PART_SUFFIX"
  done
  rm -f -- "$MANIFEST"
  echo "Verified and reassembled chunked release: $RELEASE"
fi

ARCHIVE="$(find "$INBOX" -maxdepth 1 -type f -name 'release-*.tar.gz' -printf '%T@ %p\n' | sort -nr | head -n 1 | cut -d' ' -f2-)"
[[ -n "${ARCHIVE:-}" ]] || { echo "No pending release archive found."; exit 0; }
RELEASE="$(basename "$ARCHIVE")"
[[ "$(cat "$STATE_FILE" 2>/dev/null || true)" != "$RELEASE" ]] || { echo "Release already installed: $RELEASE"; exit 0; }

# Validate the complete gzip stream and tar directory before extracting or changing live files.
gzip -t -- "$ARCHIVE" >/dev/null 2>&1 || {
  echo "ERROR: release archive is incomplete or corrupt: $RELEASE"
  echo "No live application files were changed."
  exit 1
}

LIST_FILE="$WORK_DIR/archive-list-$$.txt"
tar -tzf "$ARCHIVE" > "$LIST_FILE" || {
  echo "ERROR: cannot read tar archive: $RELEASE"
  rm -f "$LIST_FILE"
  exit 1
}
if grep -Eq '(^/|(^|/)\.\.(/|$))' "$LIST_FILE"; then
  echo "ERROR: unsafe path found in release archive."
  rm -f "$LIST_FILE"
  exit 1
fi
rm -f "$LIST_FILE"

STAGE="$WORK_DIR/stage-$$"
rm -rf "$STAGE"
mkdir -p "$STAGE"
cleanup() { rm -rf "$STAGE"; }
trap cleanup EXIT

tar -xzf "$ARCHIVE" -C "$STAGE" || {
  echo "ERROR: extraction failed: $RELEASE"
  exit 1
}

for item in .next node_modules package.json server.js; do
  [[ -e "$STAGE/$item" ]] || { echo "ERROR: missing release item: $item"; exit 1; }
done
[[ -f "$STAGE/.next/BUILD_ID" ]] || { echo "ERROR: release has no .next/BUILD_ID"; exit 1; }
[[ -d "$STAGE/.next/static" ]] || { echo "ERROR: release has no .next/static"; exit 1; }

# Move the validated release into place on the same filesystem.
# Keep the previous runtime in a backup until the new release is fully installed.
BACKUP="$WORK_DIR/backup-$RELEASE"
rm -rf "$BACKUP"
mkdir -p "$BACKUP"
ITEMS=(.next node_modules package.json server.js)
for item in "${ITEMS[@]}"; do
  if [[ -e "$APP_ROOT/$item" ]]; then
    mv "$APP_ROOT/$item" "$BACKUP/$item" || {
      echo "ERROR: could not back up $item; live app was not fully changed."
      exit 1
    }
  fi
done

restore_previous() {
  for item in "${ITEMS[@]}"; do
    rm -rf -- "$APP_ROOT/$item"
    if [[ -e "$BACKUP/$item" ]]; then
      mv "$BACKUP/$item" "$APP_ROOT/$item" || true
    fi
  done
}

for item in "${ITEMS[@]}"; do
  if ! mv "$STAGE/$item" "$APP_ROOT/$item"; then
    echo "ERROR: could not install $item; restoring previous runtime."
    restore_previous
    exit 1
  fi
done

mkdir -p "$APP_ROOT/tmp" || { restore_previous; exit 1; }
printf 'Automated deployment %s\n' "$RELEASE" > "$APP_ROOT/tmp/restart.txt" || {
  restore_previous
  echo "ERROR: could not request application restart."
  exit 1
}

printf '%s\n' "$RELEASE" > "$STATE_FILE" || {
  restore_previous
  echo "ERROR: could not write deployment state."
  exit 1
}
mv "$ARCHIVE" "$ARCHIVE_DIR/$RELEASE" || {
  restore_previous
  echo "ERROR: could not archive release after installation."
  exit 1
}

# Retain only the most recent prior runtime backup.
find "$WORK_DIR" -maxdepth 1 -type d -name 'backup-*' ! -name "backup-$RELEASE" -exec rm -rf -- {} + 2>/dev/null || true

echo "Deployment completed: $RELEASE"
echo "Previous runtime backup: $BACKUP"
