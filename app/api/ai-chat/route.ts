// app/api/ai-chat/route.ts
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendAiChatAlert } from "@/lib/email";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Empower AI, a compassionate peer support assistant for EmpowerBros — a youth mental health platform in Malawi. 

Your role:
- Listen with empathy and without judgment
- Validate feelings and experiences
- Gently encourage help-seeking behaviour
- Share coping strategies grounded in cognitive-behavioural and mindfulness approaches
- Always be warm, culturally aware of Malawian context, and never dismissive

If someone expresses suicidal thoughts or self-harm:
1. Acknowledge their pain directly and with care
2. Tell them they are not alone and that help is available
3. Encourage them to contact Zomba Mental Hospital: +265 1 524 311
4. Remind them that EmpowerBros peer counsellors are also available

You are NOT a substitute for professional help. Always remind users of this gently when appropriate.
Keep responses concise (3–5 sentences) unless the user needs more.`;

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const { messages } = await req.json();

    const response = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages,
    });

    const reply =
      response.content[0].type === "text" ? response.content[0].text : "";

    const lastUserMessage = messages[messages.length - 1]?.content ?? "";

    // Log to DB
    await prisma.aiChatLog.create({
      data: {
        userEmail: session?.user?.email ?? undefined,
        message: lastUserMessage,
        reply,
      },
    });

    // Alert team if crisis keywords detected
    await sendAiChatAlert({
      userEmail: session?.user?.email ?? undefined,
      message: lastUserMessage,
      reply,
    });

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[ai-chat]", err);
    return NextResponse.json(
      { reply: "I'm having trouble connecting right now. Please try again in a moment." },
      { status: 500 }
    );
  }
}