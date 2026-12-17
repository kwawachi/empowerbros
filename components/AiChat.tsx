// components/AiChat.tsx
"use client";

import { useEffect, useRef, useState } from "react";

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
    <div className="rounded-3xl bg-white text-[#14211b] shadow-xl shadow-black/20 flex flex-col h-[560px] overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-black/10">
        <img src="/brand/logo-mark.png" alt="" className="h-10 w-auto" />
        <div className="flex-1">
          <p className="font-semibold leading-none">Empower AI</p>
          <p className="text-xs text-[#2f8a63] mt-1">Peer support · not a counsellor</p>
        </div>
        <a href="/get-help" className="text-xs font-semibold text-[#cf6d17] hover:underline">
          Get help
        </a>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3" aria-live="polite">
        {messages.map((m, i) =>
          m.role === "bot" && (m.risk === "high" || m.risk === "imminent") ? (
            <div key={i} className="self-stretch rounded-2xl border-2 border-[#e8822a] bg-[#fff6ee] px-4 py-3 text-[15px] leading-relaxed">
              <p className="font-semibold text-[#cf6d17] mb-1">Please reach a person now</p>
              <p className="whitespace-pre-line">{m.text}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <a href="tel:+265999399765" className="rounded-full bg-[#155c3f] text-white text-sm font-semibold px-4 py-2">Call Lifeline</a>
                <a href="tel:116" className="rounded-full bg-[#155c3f] text-white text-sm font-semibold px-4 py-2">Call 116</a>
                <a href="tel:997" className="rounded-full bg-[#e8822a] text-white text-sm font-semibold px-4 py-2">Call 997</a>
              </div>
            </div>
          ) : (
            <p
              key={i}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed whitespace-pre-line ${
                m.role === "bot" ? "self-start bg-[#eef8f3] rounded-tl-sm" : "self-end bg-[#155c3f] text-white rounded-tr-sm"
              }`}
            >
              {m.text}
            </p>
          ),
        )}
        {loading && <p className="self-start bg-[#eef8f3] rounded-2xl px-4 py-2.5 text-sm animate-pulse">Typing…</p>}
        <div ref={endRef} />
      </div>

      <form
        className="flex gap-2 px-4 py-3 border-t border-black/10"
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
          className="flex-1 rounded-full border border-black/15 px-4 py-2.5 text-[15px] outline-none focus:border-[#155c3f]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-full bg-[#155c3f] hover:bg-[#0f3d2b] disabled:opacity-40 text-white text-sm font-semibold px-5"
        >
          Send
        </button>
      </form>
      <p className="text-[11px] text-center text-black/55 px-4 pb-3">
        Empower AI can make mistakes and cannot help in an emergency. In danger? Call 997. To talk: Lifeline 0999 399 765, or 116.
      </p>
    </div>
  );
}
