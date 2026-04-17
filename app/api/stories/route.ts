// app/api/stories/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendNewStoryEmail } from "@/lib/email";

// GET — fetch approved stories (public)
export async function GET() {
  try {
    const stories = await prisma.story.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        excerpt: true,
        tag: true,
        author: true,
        location: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ stories });
  } catch (err) {
    console.error("[stories GET]", err);
    return NextResponse.json({ error: "Failed to fetch stories." }, { status: 500 });
  }
}

// POST — submit a new story (must be logged in)
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "You must be signed in to submit a story." }, { status: 401 });
    }

    const { title, excerpt, content, tag, author, location } = await req.json();

    if (!title || !excerpt || !content || !tag || !author || !location) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    const story = await prisma.story.create({
      data: {
        title,
        excerpt,
        content,
        tag,
        author,
        location,
        userId: session.user.id,
        status: "PENDING",
      },
    });

    // Notify team
    await sendNewStoryEmail({ title, author, location, tag, excerpt });

    return NextResponse.json({ message: "Story submitted for review.", story }, { status: 201 });
  } catch (err) {
    console.error("[stories POST]", err);
    return NextResponse.json({ error: "Failed to submit story." }, { status: 500 });
  }
}
