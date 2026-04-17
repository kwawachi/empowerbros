// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });
  
  // Clear the session cookie
  response.cookies.set("next-auth.session-token", "", {
    maxAge: 0,
    path: "/",
  });

  return response;
}
