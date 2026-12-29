// components/AiChat.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Risk = "none" | "moderate" | "high" | "imminent";
type Message = { role: "bot" | "user"; text: string; risk?: Risk };

const WELCOME: Message = {
  role: "bot",
  text: "Hi, I'm Empower AI, a peer support chatbot. I'm not a counsellor, but I'm here to listen. What's on your mind today?",
};

export default function AiChat() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .filter((m) => m !== WELCOME)
            .map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.text })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.reply, risk: data.risk }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Something went wrong. If you need to talk to someone now, call Lifeline Malawi on 0999 399 765 or dial 116.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[14px] bg-white text-ink border border-line flex flex-col h-[clamp(26rem,calc(100dvh-7rem),35rem)] overflow-hidden">
      <div className="px-4 sm:px-5 pt-3 sm:pt-4 pb-3 border-b border-line">
        <div className="flex items-center gap-3">
          <Image src="/brand/logo-mark.png" alt="" width={28} height={34} className="h-auto w-7" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold leading-none">Empower AI</p>
            <p className="text-xs text-muted-ink mt-1">Peer support · not a counsellor</p>
          </div>
          <Link
            href="/get-help"
            className="inline-flex items-center min-h-11 text-sm font-medium text-forest-700 hover:text-forest-900 hover:underline underline-offset-4"
          >
            Get help
          </Link>
        </div>
        <p className="text-xs text-muted-ink leading-relaxed mt-2">
          Your chats are saved with your account and handled by our AI provider, Groq. If a message suggests you may be at
          risk, our team is alerted by email so we can check on you.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 flex flex-col gap-3" aria-live="polite">
        {messages.map((m, i) =>
          m.role === "bot" && (m.risk === "high" || m.risk === "imminent") ? (
            <div key={i} className="self-stretch rounded-lg border border-line border-l-4 border-l-crisis bg-white px-4 py-3 text-base sm:text-[15px] leading-relaxed">
              <p className="font-semibold text-crisis mb-1">Please reach a person now</p>
              <p className="whitespace-pre-line">{m.text}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-0 mt-2">
                <li>
                  <a href="tel:+265999399765" className="inline-flex items-center min-h-11 font-semibold text-ink underline underline-offset-4 hover:text-forest-700">
                    Call Lifeline 0999 399 765
                  </a>
                </li>
                <li>
                  <a href="tel:116" className="inline-flex items-center min-h-11 font-semibold text-ink underline underline-offset-4 hover:text-forest-700">
                    Call 116
                  </a>
                </li>
                <li>
                  <a href="tel:997" className="inline-flex items-center min-h-11 font-semibold text-crisis underline underline-offset-4">
                    Call 997
                  </a>
                </li>
              </ul>
            </div>
          ) : (
            <p
              key={i}
              className={`max-w-[88%] sm:max-w-[85%] rounded-xl px-4 py-2.5 text-base sm:text-[15px] leading-relaxed whitespace-pre-line [overflow-wrap:anywhere] ${
                m.role === "bot" ? "self-start bg-mint-50 rounded-tl-sm" : "self-end bg-forest-700 text-white rounded-tr-sm"
              }`}
            >
              {m.text}
            </p>
          ),
        )}
        {loading && (
          <p className="self-start bg-mint-50 rounded-xl px-4 py-2.5 text-sm text-muted-ink motion-safe:animate-pulse">Typing…</p>
        )}
        <div ref={endRef} />
      </div>

      <form
        className="flex gap-2 px-3 sm:px-4 py-3 border-t border-line"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <label htmlFor="ai-input" className="sr-only">Message Empower AI</label>
        <input
          id="ai-input"
          type="text"
          value={input}
          maxLength={2000}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type in English or Chichewa…"
          className="flex-1 min-w-0 h-11 rounded-lg border border-line px-3 text-base outline-none focus:border-forest-700 focus-visible:ring-2 focus-visible:ring-forest-700/30"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn !h-11 shrink-0"
        >
          Send
        </button>
      </form>
      <p className="text-xs leading-snug text-center text-muted-ink px-4 pb-3">
        Empower AI can make mistakes and cannot help in an emergency. In danger? Call 997. To talk: Lifeline 0999 399 765, or 116.
      </p>
    </div>
  );
}
