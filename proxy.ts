import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "admin_session";
const ADMIN_SESSION_TOKEN =
  process.env.ADMIN_SESSION_TOKEN || "mahyar-admin-session-v1";

const CANONICAL_HOST = "www.mahyar-bironkhu.ir";
const APEX_HOST = "mahyar-bironkhu.ir";

export function proxy(request: NextRequest) {
  // Canonicalize the public host before serving pages or static assets.
  // Prefer the forwarded host because Passenger may run Next.js behind Apache.
  const forwardedHost = request.headers.get("x-forwarded-host");
  const hostHeader =
    forwardedHost ?? request.headers.get("host") ?? request.nextUrl.host;
  const incomingHost = hostHeader
    .split(",")[0]
    .trim()
    .replace(/:\d+$/, "")
    .toLowerCase();

  if (incomingHost === APEX_HOST) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.protocol = "https:";
    canonicalUrl.hostname = CANONICAL_HOST;
    canonicalUrl.port = "";
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const { pathname } = request.nextUrl;

  // فقط مسیرهای ادمین (به جز صفحه ورود و API لاگین/لاگ‌اوت)
  const isAdminPage =
    pathname.startsWith("/admin") &&
    !pathname.startsWith("/admin/login");

  const isAdminProtectedApi =
    pathname.startsWith("/api/admin") &&
    !pathname.startsWith("/api/admin/login") &&
    !pathname.startsWith("/api/admin/logout");

  if (!isAdminPage && !isAdminProtectedApi) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const isAuthenticated = token === ADMIN_SESSION_TOKEN;

  if (!isAuthenticated) {
    if (isAdminProtectedApi) {
      return NextResponse.json(
        {
          success: false,
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
        },
        { status: 401 }
      );
    }

    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
