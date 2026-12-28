import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/config/site";

const PUBLIC_PATHS = ["/login", "/forgot-password"];

/**
 * Optimistic route guard. It only checks for a session flag cookie so that
 * signed-out users are redirected early. It is NOT a security boundary:
 * the backend must authenticate and authorize every API request.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.some((path) => pathname.startsWith(path));
  const hasSession = request.cookies.has(siteConfig.authCookie);

  if (!isPublic && !hasSession) {
    const url = new URL("/login", request.url);
    if (pathname !== "/") url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }
  if (isPublic && hasSession) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
