// middleware.ts
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);
export default auth;

export const config = {
  matcher: [
    // Protect these routes — redirect to /login if not signed in
    "/dashboard/:path*",
    "/stories/new",
    "/profile/:path*",
    // Add more protected routes here
  ],
};
