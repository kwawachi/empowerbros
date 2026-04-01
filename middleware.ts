// middleware.ts 
export { auth as middleware } from "@/auth";

export const config = {
  matcher: [
    // Protect these routes — redirect to /login if not signed in
    "/dashboard/:path*",
    "/stories/new",
    "/profile/:path*",
    // Add more protected routes here
  ],
};