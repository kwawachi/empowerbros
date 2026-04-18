// app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import NavigationBar from "@/components/ui/navigation-bar";

const FLOATING_WORDS = [
  "Mental Health", "Peer Support", "Malawi", "Breaking Stigma",
  "Community", "Youth Wellbeing", "Safe Space", "Healing",
  "Resilience", "Together", "You Are Not Alone", "Speak Up",
];

function FloatingWords() {
  return (
    <div className="relative h-14 overflow-hidden w-full pointer-events-none select-none">
      {FLOATING_WORDS.map((word, i) => (
        <span
          key={word}
          className="absolute text-[10px] font-black tracking-[.16em] uppercase text-purple-500/25 whitespace-nowrap"
          style={{
            top: `${8 + (i % 3) * 16}px`,
            animation: `floatWord ${14 + (i % 5) * 3}s linear infinite`,
            animationDelay: `${i * 2.1}s`,
          }}
        >
          {word}
        </span>
      ))}
      <style>{`
        @keyframes floatWord {
          from { transform: translateX(110vw); }
          to   { transform: translateX(-120%); }
        }
      `}</style>
    </div>
  );
}

// ── AI Chat Widget ──────────────────────────────────────────────────────────
type Message = { role: "bot" | "user"; text: string };

const WELCOME: Message = {
  role: "bot",
  text: "Hi there. I am here to listen and support you. What is on your mind today?",
};

function AiChat() {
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
    <div className="bg-[#0f0a1e] border border-purple-500/20 rounded-2xl overflow-hidden shadow-2xl shadow-purple-950/50 flex flex-col h-[460px] sm:h-[520px]">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-purple-500/15 bg-purple-950/40">
        <div className="relative">
          <div className="w-9 h-9 bg-gradient-to-br from-purple-400 to-purple-800 rounded-xl flex items-center justify-center text-base flex-shrink-0 shadow-lg shadow-purple-900/50">
            ✦
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0f0a1e]" />
        </div>
        <div className="flex-1">
          <div className="font-bold text-white text-sm leading-none mb-0.5">Empower AI</div>
          <div className="text-[10px] text-emerald-400/80 font-semibold tracking-wide">Online · Peer Support</div>
        </div>
        <span className="text-[9px] text-purple-600 font-bold uppercase tracking-widest px-2 py-1 rounded-full border border-purple-500/20">Confidential</span>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-950/25 border-b border-amber-500/15 px-5 py-2.5 flex items-start gap-2">
        <span className="text-amber-500 text-xs mt-0.5 flex-shrink-0">⚠</span>
        <p className="text-[10px] text-amber-400/75 leading-snug">
          This is a peer support tool. It is <strong className="text-amber-400/90">not a substitute for professional mental health care</strong>. For clinical help, please contact a qualified professional or call the crisis lines below.
        </p>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto px-5 py-4 bg-[#09070f]/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            {m.role === "bot" && (
              <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-800 rounded-lg flex items-center justify-center text-[10px] flex-shrink-0 mt-0.5">
                ✦
              </div>
            )}
            <div
              className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed max-w-[80%] ${
                m.role === "bot"
                  ? "bg-purple-900/40 border border-purple-500/20 text-purple-100 rounded-tl-sm"
                  : "bg-purple-700/40 border border-purple-400/20 text-white rounded-tr-sm"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2.5">
            <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-800 rounded-lg flex items-center justify-center text-[10px] flex-shrink-0 mt-0.5">✦</div>
            <div className="bg-purple-900/40 border border-purple-500/20 text-purple-300 rounded-2xl rounded-tl-sm px-4 py-3 text-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2 px-4 py-3 border-t border-purple-500/15 bg-purple-950/20">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Share what is on your mind…"
          className="flex-1 bg-white/5 border border-purple-500/20 rounded-full px-4 py-2 text-sm text-white placeholder-purple-500/40 outline-none focus:border-purple-400/50 transition-colors"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="w-9 h-9 flex items-center justify-center bg-purple-700 hover:bg-purple-600 disabled:bg-purple-900/40 text-white rounded-full transition-colors disabled:opacity-40 flex-shrink-0"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>

      {/* Crisis footer */}
      <div className="px-5 py-2.5 bg-red-950/20 border-t border-red-500/10 text-center">
        <p className="text-[10px] text-red-400/60">
          Crisis lines:{" "}
          <a href="tel:+2651524311" className="font-bold text-red-400/80 hover:text-red-400 transition-colors">+265 1 524 311</a>
          {" · "}
          <a href="tel:+265992254413" className="font-bold text-red-400/80 hover:text-red-400 transition-colors">+265 992 254 413</a>
        </p>
      </div>
    </div>
  );
}

// ── Data ────────────────────────────────────────────────────────────────────
const STORIES = [
  {
    tag: "Anxiety · School",
    title: '"I thought I was the only one struggling with exams"',
    excerpt:
      "Form 4 was the hardest year of my life. The pressure, the sleepless nights — I thought something was wrong with me specifically.",
    author: "Chisomo, 19",
    location: "Lilongwe",
  },
  {
    tag: "Depression · Recovery",
    title: '"EmpowerBros gave me the words I couldn\'t find myself"',
    excerpt:
      "After my father passed I shut everyone out. I didn't know how to ask for help until I heard someone else tell my exact story.",
    author: "Takondwa, 22",
    location: "Blantyre",
  },
  {
    tag: "Stigma · Men",
    title: '"Men are told to be strong. Nobody tells us how."',
    excerpt:
      "Growing up, showing emotion was seen as weakness. The peer circles gave me a different definition of what strength actually means.",
    author: "Yamikani, 24",
    location: "Zomba",
  },
  {
    tag: "Community · Growth",
    title: '"I came for support. I stayed to give it."',
    excerpt:
      "When I joined the sports circle I was broken. Six months later I was co-leading sessions. Healing happens through helping others.",
    author: "Blessings, 21",
    location: "Mzuzu",
  },
];

const EVENTS = [
  {
    id: "peer-support-may",
    day: "12",
    month: "May",
    title: "Peer Support Circle — Lilongwe North Secondary",
    detail: "Weekly mental health discussion group · Open to ages 15–24 · Free",
  },
  {
    id: "football-day",
    day: "19",
    month: "May",
    title: "Mental Health Awareness Football Day",
    detail: "Sports + open conversations · Kamuzu Stadium, Lilongwe · Free",
  },
  {
    id: "counsellor-training",
    day: "3",
    month: "Jun",
    title: "Peer Counsellor Training — Cohort 3",
    detail: "5-day training for aspiring peer educators · Applications open now",
  },
];

const TEAM = [
  {
    initials: "CC",
    photo: "/team/christopher.png",
    name: "Christopher Chisi",
    role: "Founder & Director",
    bio: "Graduate student in applied data science. USAID Youth Well-Being Prize finalist. Building EmpowerBros to close the mental health gap for Malawian youth.",
    link: "https://kwawachi.github.io/",
    gradient: "from-purple-500 to-violet-700",
  },
  {
    initials: "GS",
    photo: "/team/george.png",
    name: "George Sichinga",
    role: "Co-Founder",
    bio: "MSc Applied Data Science candidate at LUANAR. Agricultural economist, HPC researcher, and R & Python facilitator bringing data-driven thinking to community mental health.",
    link: "https://georgesichinga.github.io/",
    gradient: "from-indigo-500 to-purple-700",
  },
  {
    initials: "LM",
    photo: null,
    name: "Lauryn Mposi",
    role: "Planning & Events Officer",
    bio: "BSc Development Economics graduate translating economic insight into community impact — designing and coordinating EmpowerBros events and programmes across Malawi.",
    link: "https://www.linkedin.com/in/lauryn-mposi-a751511a2/",
    gradient: "from-violet-500 to-purple-800",
  },
];

// ── Analytics Section ────────────────────────────────────────────────────────
function DonutChart({ pct, color, animated }: { pct: number; color: string; animated: boolean }) {
  const size = 96, sw = 7;
  const r = (size - sw * 2) / 2;
  const circ = 2 * Math.PI * r;
  // strokeDashoffset transition is far more reliable than strokeDasharray across browsers
  const offset = animated ? circ * (1 - Math.max(pct, 1.5) / 100) : circ;
  const cx = size / 2, cy = size / 2;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={sw} />
      <circle
        cx={cx} cy={cy} r={r} fill="none"
        stroke={color} strokeWidth={sw}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.4s ease-out" }}
      />
    </svg>
  );
}

const IMPACT_STATS = [
  { value: "<10", pct: 2, label: "psychiatrists serving 19 million people", note: "critically low", color: "#f87171" },
  { value: "80+", pct: 80, label: "youth served in our 2024 Lilongwe pilot", note: "and growing", color: "#a78bfa" },
  { value: "<1%", pct: 1, label: "of young people access mental health services", note: "access gap", color: "#fb923c" },
];

const CRISIS_BARS = [
  { figure: "281", label: "suicide deaths in the first 6 months of 2024", sub: "A 20% rise from the same period in 2023", pct: 70, color: "#f87171" },
  { figure: "87%", label: "of those deaths were male", sub: "Young men aged 20 to 39 most affected", pct: 87, color: "#fb923c" },
  { figure: "11.6", label: "suicides per 100,000 people — above the global average of 10.5", sub: "Malawi Police Service and VOA News", pct: 58, color: "#fbbf24" },
  { figure: "5", label: "psychiatrists for a population of over 20 million", sub: "One public mental health hospital in the entire country", pct: 10, color: "#a78bfa" },
  { figure: "7.9%", label: "of Malawians reported suicidal behaviour in the past year", sub: "Includes ideation, planning, or attempts", pct: 79, color: "#60a5fa" },
  { figure: "2×", label: "suicide cases doubled between 2018 and 2022", sub: "From 128 to 292 cases and still rising each year", pct: 100, color: "#f472b6" },
];

function AnalyticsSection() {
  const [tab, setTab] = useState<"impact" | "crisis">("impact");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(false);
    const t = setTimeout(() => setAnimated(true), 150);
    return () => clearTimeout(t);
  }, [tab]);

  return (
    <section id="analytics" className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-[10px] font-black text-purple-500 tracking-[.16em] uppercase mb-2">Analytics</div>
      <h2 className="text-3xl font-black text-white mb-3 tracking-tight">The numbers behind our mission</h2>
      <p className="text-gray-500 text-sm mb-8 max-w-xl leading-relaxed">
        Platform impact and documented crisis data. The reality that drives everything we do.
      </p>

      <div className="flex gap-2 mb-10">
        <button
          onClick={() => setTab("impact")}
          className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${
            tab === "impact" ? "bg-purple-700 text-white" : "bg-purple-900/20 text-purple-400 border border-purple-500/20 hover:border-purple-400/40"
          }`}
        >Platform Impact</button>
        <button
          onClick={() => setTab("crisis")}
          className={`px-5 py-2 rounded-full text-sm font-bold transition-colors ${
            tab === "crisis" ? "bg-red-700/80 text-white" : "bg-red-900/10 text-red-400 border border-red-500/20 hover:border-red-400/40"
          }`}
        >Crisis Data</button>
      </div>

      {tab === "impact" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {IMPACT_STATS.map((s) => (
            <div key={s.value} className="bg-white/[.025] border border-purple-500/10 rounded-2xl p-6 flex flex-col items-center text-center gap-3 hover:border-purple-500/25 transition-colors">
              <DonutChart pct={s.pct} color={s.color} animated={animated} />
              <div className="text-4xl font-black" style={{ color: s.color }}>{s.value}</div>
              <p className="text-xs text-gray-500 leading-snug">{s.label}</p>
              <span className="text-[9px] uppercase tracking-widest font-black opacity-60" style={{ color: s.color }}>{s.note}</span>
            </div>
          ))}
        </div>
      )}

      {tab === "crisis" && (
        <div className="mb-8">
          <div className="text-[10px] font-black text-red-500 tracking-[.16em] uppercase mb-6">The reality in Malawi — documented figures</div>
          <div className="flex flex-col gap-6">
            {CRISIS_BARS.map((s, idx) => (
              <div key={s.figure}>
                <div className="flex items-start gap-3 sm:gap-4 mb-2">
                  <span className="text-xl sm:text-2xl font-black w-14 sm:w-16 flex-shrink-0 leading-none" style={{ color: s.color }}>{s.figure}</span>
                  <div>
                    <p className="text-sm text-white font-semibold leading-snug">{s.label}</p>
                    <p className="text-[10px] text-gray-600 mt-0.5">{s.sub}</p>
                  </div>
                </div>
                <div className="h-1.5 bg-white/[.04] rounded-full overflow-hidden ml-0 sm:ml-20">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: animated ? `${s.pct}%` : "0%",
                      backgroundColor: s.color,
                      transitionDelay: `${idx * 80}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-gray-700 mt-8">
            Sources: Malawi Police Service (2024) · Ministry of Health Malawi (2023–24) · VOA News · Pan African Medical Journal · PMC / Health Science Reports
          </p>
        </div>
      )}

      <div className="bg-red-950/30 border border-red-500/25 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="text-3xl">🆘</div>
        <div className="flex-1">
          <div className="font-black text-red-300 text-sm mb-1">If you are in crisis right now</div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Zomba Mental Hospital:{" "}
            <a href="tel:+2651524311" className="text-red-400 font-bold">+265 1 524 311</a>
            {"  ·  "}
            St John of God:{" "}
            <a href="tel:+265992254413" className="text-red-400 font-bold">+265 992 254 413</a>
          </p>
        </div>
        <Link href="/resources" className="px-5 py-2 bg-red-700 hover:bg-red-600 text-white text-xs font-bold rounded-full transition-colors whitespace-nowrap">
          All resources →
        </Link>
      </div>
    </section>
  );
}

// ── Event Registration Modal ─────────────────────────────────────────────────
function EventModal({ eventTitle, onClose }: { eventTitle: string; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", surname: "", age: "", contact: "", event: eventTitle, sponsorship: false });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/event-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error || "Failed. Try again."); }
      else setDone(true);
    } catch { setError("Network error. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-md bg-[#0f0a1e] border border-purple-500/20 rounded-2xl p-7 shadow-2xl shadow-purple-950/60">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-[10px] font-black text-purple-500 tracking-[.16em] uppercase mb-1">Register interest</div>
            <h3 className="font-black text-white text-base leading-tight">Join the event</h3>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-white hover:bg-white/5 rounded-full transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {done ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-purple-700/30 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">✦</div>
            <p className="font-bold text-white mb-1">You are registered!</p>
            <p className="text-xs text-gray-500 mb-5">We will reach out with details closer to the event.</p>
            <button onClick={onClose} className="px-6 py-2.5 bg-purple-700 hover:bg-purple-600 text-white font-bold text-sm rounded-full transition-colors">Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1">First name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="First name" className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-purple-500/30 outline-none focus:border-purple-400/50 transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1">Surname</label>
                <input required value={form.surname} onChange={(e) => setForm({ ...form, surname: e.target.value })} placeholder="Surname" className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-purple-500/30 outline-none focus:border-purple-400/50 transition-colors" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1">Age</label>
                <input type="number" min="10" max="99" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="Your age" className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-purple-500/30 outline-none focus:border-purple-400/50 transition-colors" />
              </div>
              <div>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1">Contact</label>
                <input required value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="Phone or email" className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-purple-500/30 outline-none focus:border-purple-400/50 transition-colors" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1">Event</label>
              <select value={form.event} onChange={(e) => setForm({ ...form, event: e.target.value, sponsorship: false })} className="w-full bg-[#0f0a1e] border border-purple-500/20 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-purple-400/50 transition-colors">
                {EVENTS.map((ev) => <option key={ev.id} value={ev.title}>{ev.title}</option>)}
                <option value="Sponsorship">Interested in Sponsorship</option>
              </select>
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${form.sponsorship ? "bg-purple-600 border-purple-500" : "border-purple-500/30 bg-white/5"}`} onClick={() => setForm({ ...form, sponsorship: !form.sponsorship, event: !form.sponsorship ? "Sponsorship" : EVENTS[0].title })}>
                {form.sponsorship && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}
              </div>
              <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">I am interested in sponsoring EmpowerBros</span>
            </label>
            {error && <p className="text-xs text-red-400 bg-red-950/30 border border-red-500/20 rounded-xl px-3 py-2.5">{error}</p>}
            <button type="submit" disabled={loading} className="w-full py-3 bg-purple-700 hover:bg-purple-600 text-white font-black text-sm rounded-full transition-colors disabled:opacity-40 mt-1">
              {loading ? "Submitting…" : "Register interest"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ── Main Page ───────────────────────────────────────────────────────────────
export default function HomePage() {
  const [activeEvent, setActiveEvent] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#09070f] text-[#e8e2f8]">
      {activeEvent !== null && (
        <EventModal eventTitle={activeEvent} onClose={() => setActiveEvent(null)} />
      )}
      <NavigationBar />

      <FloatingWords />

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-6 pt-12 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-900/30 border border-purple-500/25 text-purple-300 text-[10px] font-black px-4 py-1.5 rounded-full mb-8 tracking-[.14em] uppercase">
          <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
          Peer-led mental health · Malawi
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] text-white mb-6 tracking-tight sm:tracking-[-2px]">
          Better mental health
          <br />
          starts with{" "}
          <span className="text-purple-400">community</span>
        </h1>

        <p className="text-base text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed">
          EmpowerBros creates safe peer support spaces where vulnerable youth in
          Malawi find belonging, develop coping skills, and break the silence
          together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register"
            className="px-8 py-3.5 bg-purple-700 hover:bg-purple-600 text-white font-black rounded-full transition-colors text-sm tracking-wide"
          >
            Share your story →
          </Link>
          <Link
            href="/login"
            className="px-8 py-3.5 bg-transparent border border-purple-500/35 hover:border-purple-400/60 text-purple-300 font-black rounded-full transition-colors text-sm"
          >
            Read stories
          </Link>
        </div>
      </section>

      <div className="border-t border-purple-500/10" />

      {/* ANALYTICS (merged stats) */}
      <AnalyticsSection />

      <div className="border-t border-purple-500/10" />

      {/* FEATURED STORIES */}
      <section id="stories" className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-[10px] font-black text-purple-500 tracking-[.16em] uppercase mb-2">
          Featured stories
        </div>
        <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
          Voices from the community
        </h2>
        <p className="text-gray-500 text-sm mb-10 max-w-lg leading-relaxed">
          Real stories from young people across Malawi — shared to break stigma
          and build solidarity.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {STORIES.map((s, i) => (
            <div key={s.title} className="relative">
              {/* Thought bubble body */}
              <div className="bg-purple-900/15 border border-purple-500/15 rounded-[28px] p-6 hover:bg-purple-900/25 hover:border-purple-500/30 transition-all cursor-pointer group shadow-lg shadow-purple-950/20">
                <div className="text-[9px] font-black text-purple-500 tracking-widest uppercase mb-3">{s.tag}</div>
                <h3 className="font-bold text-[#e8e2f8] text-sm leading-snug mb-3 group-hover:text-purple-300 transition-colors">{s.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4">{s.excerpt}</p>
                <div className="text-[10px] text-gray-600 flex gap-2">
                  <span className="text-purple-600">●</span>
                  {s.author} · {s.location}
                </div>
              </div>
              {/* Thought trail — alternates left/right */}
              <div className={`flex items-end gap-1.5 mt-1.5 ${i % 2 === 0 ? "pl-10" : "justify-end pr-10"}`}>
                <div className="w-4 h-4 rounded-full bg-purple-900/20 border border-purple-500/15" />
                <div className="w-2.5 h-2.5 rounded-full bg-purple-900/15 border border-purple-500/10" />
                <div className="w-1.5 h-1.5 rounded-full bg-purple-900/10" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/login"
            className="inline-block px-6 py-2.5 border border-purple-500/30 text-purple-400 text-xs font-bold rounded-full hover:border-purple-400/60 transition-colors"
          >
            Read all stories →
          </Link>
        </div>
      </section>

      <div className="border-t border-purple-500/10" />

      {/* EVENTS */}
      <section id="events" className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-[10px] font-black text-purple-500 tracking-[.16em] uppercase mb-2">
          Upcoming events
        </div>
        <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
          Join us in person
        </h2>
        <p className="text-gray-500 text-sm mb-10 max-w-lg leading-relaxed">
          From peer circles to sports days — find an event near you.
        </p>

        <div className="flex flex-col gap-4">
          {EVENTS.length === 0 ? (
            <div className="bg-white/[.02] border border-purple-500/10 rounded-2xl p-10 text-center">
              <div className="w-12 h-12 bg-purple-950/50 border border-purple-500/15 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">📅</div>
              <p className="font-bold text-white/60 text-sm mb-1">No events this month</p>
              <p className="text-xs text-gray-600">Be on the lookout for future events — follow us on social media to stay updated.</p>
            </div>
          ) : (
            EVENTS.map((e) => (
              <div
                key={e.title}
                className="flex gap-5 bg-white/[.03] border border-purple-500/12 rounded-2xl p-5 hover:border-purple-500/30 transition-colors group"
              >
                <div className="min-w-[52px] bg-purple-700 rounded-xl flex flex-col items-center justify-center p-2 text-center flex-shrink-0">
                  <span className="text-xl font-black text-white leading-none">{e.day}</span>
                  <span className="text-[9px] font-bold text-purple-200 uppercase tracking-wider">{e.month}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[#e8e2f8] text-sm mb-1">{e.title}</h3>
                  <p className="text-xs text-gray-500">{e.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveEvent(e.title)}
                  className="flex-shrink-0 self-center flex items-center gap-1.5 text-[11px] font-bold text-purple-300 border border-purple-500/25 hover:border-purple-400/60 hover:bg-purple-900/20 rounded-full px-4 py-2 transition-all duration-200"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  Interested
                </button>
              </div>
            ))
          )}
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setActiveEvent("Sponsorship")}
            className="inline-flex items-center gap-2 text-xs text-purple-500 hover:text-purple-300 border border-purple-500/15 hover:border-purple-500/40 rounded-full px-5 py-2.5 transition-all"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Interested in sponsoring EmpowerBros?
          </button>
        </div>
      </section>

      {/* QUOTE BAND */}
      <section className="bg-purple-950/60 border-y border-purple-500/20 py-16 px-6 text-center">
        <blockquote className="max-w-2xl mx-auto">
          <p className="text-xl sm:text-2xl font-light italic text-white leading-relaxed mb-4">
            "Mental health is foundational to youth flourishing, enabling young
            people to learn effectively, build relationships, and reach their
            full potential."
          </p>
          <cite className="text-[10px] text-purple-500 uppercase tracking-[.16em] font-black not-italic">
            — Christopher Chisi, Founder · EmpowerBros
          </cite>
        </blockquote>
      </section>

      {/* AI CHAT */}
      <section id="ai" className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-[10px] font-black text-purple-500 tracking-[.16em] uppercase mb-2">
          AI wellness guide
        </div>
        <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
          Talk to Empower AI
        </h2>
        <p className="text-gray-500 text-sm mb-8 max-w-lg leading-relaxed">
          A safe, confidential space to share what's on your mind — powered by
          AI, guided by compassion.
        </p>
        <AiChat />
      </section>

      <div className="border-t border-purple-500/10" />

      {/* TEAM */}
      <section id="team" className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-[10px] font-black text-purple-500 tracking-[.16em] uppercase mb-2">
          Our team
        </div>
        <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
          The people behind EmpowerBros
        </h2>
        <p className="text-gray-500 text-sm mb-10 max-w-lg leading-relaxed">
          A passionate team of young Malawians building the mental health
          support they wished they'd had growing up.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((member) => (
            <div key={member.name} className="group relative">
              {/* Glow layer */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />

              <div className="relative bg-[#0d0818] border border-purple-500/15 rounded-2xl p-7 text-center flex flex-col items-center group-hover:border-purple-500/40 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-purple-950/60 transition-all duration-300">

                {/* Avatar ring */}
                <div className={`p-[2px] rounded-full bg-gradient-to-br ${member.gradient} mb-5 shadow-lg`}>
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={80}
                      height={80}
                      className="w-20 h-20 rounded-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-[#09070f] flex items-center justify-center text-2xl font-black text-white">
                      {member.initials}
                    </div>
                  )}
                </div>

                {/* Name */}
                <h3 className="font-bold text-white text-base mb-2 leading-tight">{member.name}</h3>

                {/* Role badge */}
                <div className="inline-flex items-center gap-1.5 bg-purple-950/60 border border-purple-500/20 rounded-full px-3 py-1 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                  <span className="text-[9px] font-black text-purple-400 uppercase tracking-[.12em]">{member.role}</span>
                </div>

                {/* Bio */}
                <p className="text-xs text-gray-500 leading-relaxed mb-5 flex-1">{member.bio}</p>

                {/* Profile link */}
                {member.link ? (
                  <a
                    href={member.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-bold text-purple-300 border border-purple-500/25 hover:border-purple-400/60 hover:bg-purple-900/20 hover:text-purple-200 rounded-full px-4 py-2 transition-all duration-200"
                  >
                    {member.link.includes("linkedin") ? (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                    ) : (
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    )}
                    {member.link.includes("linkedin") ? "LinkedIn" : "View profile"}
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-[11px] text-gray-700 px-4 py-2">
                    <span className="w-1 h-1 rounded-full bg-gray-700" />
                    EmpowerBros Team
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-purple-500/10 py-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Social media row */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <a href="https://www.facebook.com/search/top?q=empowerbros" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-purple-500/15 text-gray-600 hover:text-[#1877f2] hover:border-[#1877f2]/40 hover:bg-[#1877f2]/5 transition-all duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://instagram.com/EmpowerBros_" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-purple-500/15 text-gray-600 hover:text-[#e1306c] hover:border-[#e1306c]/40 hover:bg-[#e1306c]/5 transition-all duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="mailto:empowerbrosmw@gmail.com" aria-label="Email"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-purple-500/15 text-gray-600 hover:text-purple-400 hover:border-purple-400/40 hover:bg-purple-900/10 transition-all duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
            <a href="https://github.com/kwawachi/empowerbros" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-purple-500/15 text-gray-600 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-200">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.936.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-5">
            <div className="text-xs text-gray-700">
              © {new Date().getFullYear()} EmpowerBros · Founded by Christopher Chisi · Lilongwe, Malawi
            </div>
            <div className="flex items-center gap-4 text-[11px] text-gray-700">
              <a href="mailto:empowerbrosmw@gmail.com" className="hover:text-purple-400 transition-colors">empowerbrosmw@gmail.com</a>
            </div>
          </div>
          <div className="text-[11px] text-purple-800 text-center">
            If you are in crisis, please call{" "}
            <a href="tel:+2651524311" className="text-purple-600 hover:text-purple-400 transition-colors">+265 1 524 311</a>
            {" "}— you are not alone.
          </div>
        </div>
      </footer>
    </main>
  );
}
