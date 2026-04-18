// middleware.ts
// Edge-compatible middleware — does NOT import Prisma or server-only code
import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow auth routes (NextAuth callbacks must not be blocked)
  if (pathname.startsWith("/api/auth") || 
      pathname === "/login" || 
      pathname === "/register" ||
      pathname === "/forgot-password" ||
      pathname.startsWith("/reset-password")) {
    return NextResponse.next();
  }

  // Routes requiring authentication
  const protectedRoutes = [
    "/",
    "/dashboard",
    "/stories/new",
    "/new-story",
    "/profile",
  ];

  const isProtected = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );

  if (isProtected) {
    // Check for NextAuth v5 session cookie (authjs.*) or legacy (next-auth.*)
    const sessionCookie = req.cookies.get("authjs.session-token") ||
                         req.cookies.get("__Secure-authjs.session-token") ||
                         req.cookies.get("next-auth.session-token") ||
                         req.cookies.get("__Secure-next-auth.session-token");

    if (!sessionCookie) {
      // No session — redirect to login with return-to URL
      return NextResponse.redirect(
        new URL(`/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Protect these routes — redirect to /login if not signed in
    "/",
    "/dashboard/:path*",
    "/stories/:path*",
    "/new-story/:path*",
    "/profile/:path*",
  ],
};