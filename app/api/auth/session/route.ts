// app/api/auth/session/route.ts
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.NEXTAUTH_SECRET || "your-secret-key"
);

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("next-auth.session-token")?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const verified = await jwtVerify(token, SECRET);
    const user = verified.payload as { id?: unknown; email?: unknown; name?: unknown };

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    return NextResponse.json({ user: null });
  }
}
