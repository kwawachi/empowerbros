// app/api/ai-chat/route.ts
// Empower AI pipeline:
//   1. Require a signed-in user (the chat lives on the dashboard).
//   2. Validate and trim the conversation.
//   3. Check crisis risk BEFORE the model. High or imminent risk gets the fixed,
//      clinician-approved crisis reply and never goes to the model.
//   4. Retrieve vetted knowledge passages and call the model.
//   5. Guard the output: remove any phone number not on the vetted list, and add
//      a helpline line for moderate risk if the model left it out.
//   6. If the model fails or has no key, reply with a safe static message.
//   7. Log and alert the team on risk.
import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendAiChatAlert } from "@/lib/email";
import { allowedNumberDigits } from "@/lib/helplines";
import { MODERATE_INSTRUCTION, SYSTEM_PROMPT } from "@/lib/ai/prompt";
import { formatContext, retrieve } from "@/lib/ai/retrieve";
import {
  MODERATE_FOOTER,
  crisisReply,
  detectConversationRisk,
  stripUnknownNumbers,
  type RiskLevel,
} from "@/lib/ai/safety";

const MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const MAX_TURNS = 12;
const MAX_CHARS = 2000;
const ALLOWED = allowedNumberDigits();

const FALLBACK =
  "I'm having trouble connecting right now, sorry. If you need to talk to someone, Lifeline Malawi is free on 0999 399 765, or dial 116 if you are under 18. If you are in danger, call 997.";

type InMsg = { role: "user" | "assistant"; content: string };

function cleanMessages(raw: unknown): InMsg[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((m): m is InMsg => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS).trim() }))
    .filter((m) => m.content.length > 0)
    .slice(-MAX_TURNS);
}

async function logAndAlert(email: string | undefined, message: string, reply: string, risk: RiskLevel) {
  try {
    await prisma.aiChatLog.create({ data: { userEmail: email, message, reply } });
  } catch (err) {
    console.warn("[ai-chat] DB logging failed:", err);
  }
  if (risk !== "none") {
    try {
      await sendAiChatAlert({ userEmail: email, message, reply, risk });
    } catch (err) {
      console.warn("[ai-chat] Alert failed:", err);
    }
  }
}

export async function POST(req: NextRequest) {
  const session = await auth?.();
  if (!session?.user) {
    return NextResponse.json(
      {
        reply:
          "Please sign in or create a free account to chat with Empower AI. If you need help right now, call Lifeline Malawi on 0999 399 765 or dial 116.",
        risk: "none",
      },
      { status: 401 },
    );
  }
  const email = session.user.email ?? undefined;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ reply: "Please send a message to get started.", risk: "none" }, { status: 400 });
  }
  const messages = cleanMessages((body as { messages?: unknown })?.messages);
  const userMessages = messages.filter((m) => m.role === "user").map((m) => m.content);
  const lastUser = userMessages[userMessages.length - 1];
  if (!lastUser) {
    return NextResponse.json({ reply: "Please send a message to get started.", risk: "none" }, { status: 400 });
  }

  // 3. Crisis check before the model
  const risk = detectConversationRisk(userMessages);
  if (risk.level === "high" || risk.level === "imminent") {
    const reply = crisisReply(risk.level);
    await logAndAlert(email, lastUser, reply, risk.level);
    return NextResponse.json({ reply, risk: risk.level });
  }

  // 4. Retrieval and model call
  const context = formatContext(retrieve(userMessages.slice(-2).join(" ")));
  const system = [
    SYSTEM_PROMPT,
    context ? `REFERENCE NOTES (vetted; use if relevant):\n${context}` : "",
    risk.level === "moderate" ? MODERATE_INSTRUCTION : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  let reply = FALLBACK;
  if (process.env.GROQ_API_KEY) {
    try {
      const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
      const response = await client.chat.completions.create({
        model: MODEL,
        max_tokens: 400,
        temperature: 0.6,
        messages: [{ role: "system", content: system }, ...messages],
      });
      const text = response.choices[0]?.message?.content?.trim();
      if (text) reply = text;
    } catch (err) {
      console.error("[ai-chat] model error", err);
    }
  }

  // 5. Output guardrails
  reply = stripUnknownNumbers(reply, ALLOWED);
  if (risk.level === "moderate" && !/0999 ?399 ?765|\b116\b/.test(reply)) {
    reply = `${reply}\n\n${MODERATE_FOOTER}`;
  }

  await logAndAlert(email, lastUser, reply, risk.level);
  return NextResponse.json({ reply, risk: risk.level });
}
