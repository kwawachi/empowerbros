// components/AiChat.tsx
"use client";

import { useState, useEffect, useRef } from "react";

type Message = { role: "bot" | "user"; text: string };

const WELCOME: Message = {
  role: "bot",
  text: "Hi there! I'm Empower AI. I'm here to listen and support you. What's on your mind?",
};

export default function AiChat() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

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
            .filter((m) => m.role !== "bot" || m !== WELCOME)
            .map((m) => ({
              role: m.role === "user" ? "user" : "assistant",
              content: m.text,
            })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-5 flex flex-col h-[520px] gap-4 shadow-lg">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-purple-500/20">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
          🤖
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-white text-sm">Empower AI</div>
          <div className="text-xs text-purple-400 font-semibold tracking-wider uppercase leading-tight">
            Confidential Support
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2 min-h-64">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-lg px-3 py-2 text-xs leading-relaxed break-words ${
              m.role === "bot"
                ? "bg-purple-900/50 border border-purple-500/20 text-purple-100 self-start max-w-xs"
                : "bg-purple-600/40 border border-purple-400/30 text-white self-end max-w-xs"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="bg-purple-900/50 border border-purple-500/20 text-purple-200 rounded-lg px-3 py-2 text-xs self-start max-w-xs">
            <span className="animate-pulse">Thinking…</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="flex gap-2 pt-2 border-t border-purple-500/20">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask Empower AI…"
          className="flex-1 bg-white/5 border border-purple-500/30 rounded-lg px-3 py-2 text-xs text-white placeholder-purple-400/50 outline-none focus:border-purple-400/60 focus:bg-white/8 transition-all"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="px-3 py-2 bg-purple-700 hover:bg-purple-600 disabled:bg-purple-900 text-white text-xs font-bold rounded-lg transition-colors disabled:opacity-50 flex-shrink-0"
        >
          Send
        </button>
      </div>

      {/* Disclaimer */}
      <div className="text-xs text-purple-400 text-center leading-tight space-y-1 pt-1 border-t border-purple-500/10">
        <p>Confidential peer support</p>
        <p className="text-red-400/70 font-semibold">Crisis: +265 1 524 311</p>
      </div>
    </div>
  );
}
