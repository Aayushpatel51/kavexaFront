import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ONLY_ROUTES = new Set([
  "/",
  "/login",
  "/signup",
  "/forget-password",
  "/forgetpassword",
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("access_token")?.value;
  const isAuthenticated = Boolean(token);
  const isPublicOnlyRoute = PUBLIC_ONLY_ROUTES.has(pathname);

  if (!isAuthenticated && pathname === "/forgetpassword") {
    return NextResponse.redirect(new URL("/forget-password", request.url));
  }

  if (isAuthenticated && isPublicOnlyRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (!isAuthenticated && !isPublicOnlyRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.svg$).*)",
  ],
};
