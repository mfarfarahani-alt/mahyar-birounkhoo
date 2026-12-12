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
flock -n 9 || exit 0

command -v rsync >/dev/null 2>&1 || { echo "ERROR: rsync is not installed"; exit 1; }
command -v tar >/dev/null 2>&1 || { echo "ERROR: tar is not installed"; exit 1; }

# Process the newest complete release archive; older pending archives are superseded.
ARCHIVE="$(find "$INBOX" -maxdepth 1 -type f -name 'release-*.tar.gz' -printf '%T@ %p\n' | sort -nr | head -n 1 | cut -d' ' -f2-)"
[[ -n "${ARCHIVE:-}" ]] || exit 0
RELEASE="$(basename "$ARCHIVE")"
[[ "$(cat "$STATE_FILE" 2>/dev/null || true)" != "$RELEASE" ]] || exit 0

STAGE="$WORK_DIR/stage-$$"
rm -rf "$STAGE"
mkdir -p "$STAGE"
cleanup() { rm -rf "$STAGE"; }
trap cleanup EXIT

# Reject unsafe archive paths before extraction.
if tar -tzf "$ARCHIVE" | grep -Eq '(^/|(^|/)\.\.(/|$))'; then
  echo "ERROR: unsafe path found in release archive"
  exit 1
fi

tar -xzf "$ARCHIVE" -C "$STAGE"
test -f "$STAGE/server.js"
test -f "$STAGE/.next/BUILD_ID"
test -d "$STAGE/node_modules"
test -d "$STAGE/.next/static"

# Preserve user data and hosting configuration. The release package intentionally
# does not contain public/, so PDFs and other uploaded public assets remain untouched.
rsync -a --delete \
  --exclude='/public/' \
  --exclude='/.htaccess' \
  --exclude='/nodevenv/' \
  --exclude='/scripts/' \
  --exclude='/.deploy-*' \
  --exclude='/release-*.tar.gz' \
  "$STAGE/" "$APP_ROOT/"

mkdir -p "$APP_ROOT/tmp"
printf 'Automated deployment %s\n' "$RELEASE" > "$APP_ROOT/tmp/restart.txt"
printf '%s\n' "$RELEASE" > "$STATE_FILE"
mv "$ARCHIVE" "$ARCHIVE_DIR/$RELEASE"

# Keep the latest two release archives for recovery.
find "$ARCHIVE_DIR" -maxdepth 1 -type f -name 'release-*.tar.gz' -printf '%T@ %p\n' \
  | sort -nr | tail -n +3 | cut -d' ' -f2- | while IFS= read -r old; do
      [[ -n "$old" ]] && rm -f -- "$old"
    done

echo "Deployment completed: $RELEASE"
