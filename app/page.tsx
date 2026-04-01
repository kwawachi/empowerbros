// app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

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
  text: "Hi...,you. I'm Empower AI, a safe and confidential space to talk. What's on your mind today?",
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
    <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 bg-purple-700 rounded-xl flex items-center justify-center text-xl">
          🤖
        </div>
        <div>
          <div className="font-bold text-white text-base">Empower AI</div>
          <div className="text-[10px] text-purple-400 font-bold tracking-widest uppercase">
            Always here · Confidential · Free
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 max-h-72 overflow-y-auto mb-5 pr-1">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-xl px-4 py-3 text-sm leading-relaxed max-w-[86%] ${
              m.role === "bot"
                ? "bg-purple-900/40 border border-purple-500/20 text-purple-200 self-start"
                : "bg-white/5 border border-white/10 text-gray-300 self-end"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="bg-purple-900/40 border border-purple-500/20 text-purple-300 rounded-xl px-4 py-3 text-sm max-w-[86%] self-start">
            <span className="animate-pulse">Thinking…</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Share what's on your mind…"
          className="flex-1 bg-white/5 border border-purple-500/20 rounded-full px-4 py-2.5 text-sm text-white placeholder-purple-500/50 outline-none focus:border-purple-400/50"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="px-5 py-2.5 bg-purple-700 hover:bg-purple-600 text-white text-sm font-bold rounded-full disabled:opacity-40 transition-colors"
        >
          Send
        </button>
      </div>

      <p className="text-[10px] text-purple-600 mt-3 text-center">
        Not a substitute for professional help. If you are in crisis,{" "}
        <a href="/resources" className="underline">reach out here</a>.
      </p>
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
    day: "12",
    month: "May",
    title: "Peer Support Circle — Lilongwe North Secondary",
    detail: "Weekly mental health discussion group · Open to ages 15–24 · Free",
  },
  {
    day: "19",
    month: "May",
    title: "Mental Health Awareness Football Day",
    detail: "Sports + open conversations · Kamuzu Stadium, Lilongwe · Free",
  },
  {
    day: "3",
    month: "Jun",
    title: "Peer Counsellor Training — Cohort 3",
    detail: "5-day training for aspiring peer educators · Applications open now",
  },
];

const TEAM = [
  {
    initials: "CC",
    name: "Christopher Chisi",
    role: "Founder & Director",
    bio: "Graduate student in applied data science. USAID Youth Well-Being Prize finalist. Building EmpowerBros to close the mental health gap for Malawian youth.",
    link: null,
  },
  {
    initials: "GS",
    name: "George Sichinga",
    role: "Co-Founder",
    bio: "MSc Applied Data Science candidate at LUANAR. Agricultural economist, HPC researcher, and R & Python facilitator bringing data-driven thinking to community mental health.",
    link: "https://georgesichinga.github.io/",
  },
  {
    initials: "LM",
    name: "Lauryn Mposi",
    role: "Planning & Events Officer",
    bio: "BSc Development Economics graduate translating economic insight into community impact  designing and coordinating EmpowerBros events and programmes across Malawi.",
    link: null,
  },
];

// ── Real Malawi mental health statistics (sourced from MPS, WHO, Ministry of Health) ──
const MH_STATS = [
  {
    figure: "281",
    label: "suicide deaths in Malawi in just the first 6 months of 2024",
    sub: "20% rise from the same period in 2023, Malawi Police Service",
    color: "text-red-400",
    border: "border-red-500/20",
    bg: "bg-red-900/10",
  },
  {
    figure: "87%",
    label: "of those who died by suicide in 2024 were male",
    sub: "246 of 281 cases: young men aged 20–39 most affected",
    color: "text-orange-400",
    border: "border-orange-500/20",
    bg: "bg-orange-900/10",
  },
  {
    figure: "11.6",
    label: "suicides per 100,000 people in Malawi",
    sub: "Above the global average of 10.5, VOA / Malawi Police Service",
    color: "text-amber-400",
    border: "border-amber-500/20",
    bg: "bg-amber-900/10",
  },
  {
    figure: "5",
    label: "psychiatrists serving a population of over 20 million",
    sub: "One public mental health hospital in the entire country",
    color: "text-purple-400",
    border: "border-purple-500/20",
    bg: "bg-purple-900/10",
  },
  {
    figure: "7.9%",
    label: "of Malawians reported suicidal behaviour in the past year",
    sub: "Ideation, planning, or attempt, national representative survey",
    color: "text-blue-400",
    border: "border-blue-500/20",
    bg: "bg-blue-900/10",
  },
  {
    figure: "2×",
    label: "suicide cases doubled between 2018 and 2022",
    sub: "From 128 to 292 cases and still rising each year since",
    color: "text-pink-400",
    border: "border-pink-500/20",
    bg: "bg-pink-900/10",
  },
];

// ── Main Page ───────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#09070f] text-[#e8e2f8]">

      {/* NAV */}
      <nav className="bg-[#0f0a1e]/95 border-b border-purple-500/15 px-6 py-4 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-purple-700 rounded-full flex items-center justify-center font-black text-white text-base">
              E
            </div>
            <span className="font-extrabold text-lg text-purple-300 tracking-tight">
              EmpowerBros
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            {["Stories", "Reality", "Events", "Team"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-4 py-2 text-xs font-bold text-purple-400 hover:text-purple-200 tracking-wider uppercase transition-colors"
              >
                {item}
              </a>
            ))}
            <Link
              href="/login"
              className="px-4 py-2 text-xs font-bold text-purple-300 border border-purple-500/30 rounded-full hover:border-purple-400/60 transition-colors ml-2"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-xs font-bold bg-purple-700 hover:bg-purple-600 text-white rounded-full transition-colors"
            >
              Join free
            </Link>
          </div>
        </div>
      </nav>

      {/* FLOATING WORDS */}
      <FloatingWords />

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-6 pt-12 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-900/30 border border-purple-500/25 text-purple-300 text-[10px] font-black px-4 py-1.5 rounded-full mb-8 tracking-[.14em] uppercase">
          <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
          Peer-led mental health · Malawi
        </div>

        <h1 className="text-5xl sm:text-6xl font-black leading-[1.08] text-white mb-6 tracking-[-2px]">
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

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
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

        <div className="inline-flex items-center gap-2 bg-amber-900/20 border border-amber-500/25 rounded-xl px-4 py-2.5 text-[11px] text-amber-400 font-bold tracking-wide">
         
        </div>
      </section>

      {/* PLATFORM STATS */}
      <section className="max-w-4xl mx-auto px-6 pb-20 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { n: "<10", l: "psychiatrists for 19 million people in Malawi" },
          { n: "80+", l: "youth served in our 2024 Lilongwe pilot" },
          { n: "<1%", l: "of youth access mental health services" },
        ].map((s) => (
          <div
            key={s.n}
            className="bg-purple-900/10 border border-purple-500/15 rounded-2xl p-6 text-center"
          >
            <div className="text-3xl font-black text-purple-400 mb-1">{s.n}</div>
            <div className="text-xs text-gray-500 leading-snug">{s.l}</div>
          </div>
        ))}
      </section>

      <div className="border-t border-purple-500/10" />

      {/* REAL MALAWI STATS, visible to everyone, no login required */}
      <section id="reality" className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-[10px] font-black text-red-500 tracking-[.16em] uppercase mb-2">
          The reality in Malawi
        </div>
        <h2 className="text-3xl font-black text-white mb-3 tracking-tight">
          This is why EmpowerBros exists
        </h2>
        <p className="text-gray-500 text-sm mb-2 max-w-xl leading-relaxed">
          These are not projections. These are documented figures from the Malawi Police Service,
          the Ministry of Health, and peer-reviewed research. The crisis is real — and it is
          growing.
        </p>
        <p className="text-[11px] text-gray-600 mb-10 max-w-xl">
          If you or someone you know is struggling, you are not alone.{" "}
          <a href="#ai" className="text-purple-500 underline">Talk to Empower AI</a> or{" "}
          <a href="/resources" className="text-purple-500 underline">find support here</a>.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {MH_STATS.map((s) => (
            <div
              key={s.figure}
              className={`${s.bg} border ${s.border} rounded-2xl p-6`}
            >
              <div className={`text-4xl font-black mb-2 ${s.color}`}>{s.figure}</div>
              <p className="text-sm text-white font-semibold leading-snug mb-2">{s.label}</p>
              <p className="text-[10px] text-gray-500 leading-relaxed">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Crisis callout */}
        <div className="bg-red-950/30 border border-red-500/25 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="text-3xl">🆘</div>
          <div className="flex-1">
            <div className="font-black text-red-300 text-sm mb-1">
              If you are in crisis right now
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Zomba Mental Hospital crisis line:{" "}
              <a href="tel:+2651524311" className="text-red-400 font-bold">+265 1 524 311</a>
              {"  ·  "}
              St John of God:{" "}
              <a href="tel:+265992254413" className="text-red-400 font-bold">+265 992 254 413</a>
            </p>
          </div>
          <Link
            href="/resources"
            className="px-5 py-2 bg-red-700 hover:bg-red-600 text-white text-xs font-bold rounded-full transition-colors whitespace-nowrap"
          >
            All resources →
          </Link>
        </div>

        <p className="text-[10px] text-gray-700 mt-4">
          Sources: Malawi Police Service (2024) · Ministry of Health Malawi (2023–24) ·
          VOA News · Pan African Medical Journal · PMC / Health Science Reports
        </p>
      </section>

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
          Real stories from young people across Malawi  shared to break stigma
          and build solidarity.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {STORIES.map((s) => (
            <div
              key={s.title}
              className="bg-white/[.03] border border-purple-500/12 rounded-2xl p-6 hover:border-purple-500/30 transition-colors group cursor-pointer"
            >
              <div className="text-[9px] font-black text-purple-500 tracking-widest uppercase mb-3">
                {s.tag}
              </div>
              <h3 className="font-bold text-[#e8e2f8] text-sm leading-snug mb-3 group-hover:text-purple-300 transition-colors">
                {s.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4">
                {s.excerpt}
              </p>
              <div className="text-[10px] text-gray-600 flex gap-2">
                <span className="text-purple-600">●</span>
                {s.author} · {s.location}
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
          {EVENTS.map((e) => (
            <div
              key={e.title}
              className="flex gap-5 bg-white/[.03] border border-purple-500/12 rounded-2xl p-5 hover:border-purple-500/30 transition-colors"
            >
              <div className="min-w-[52px] bg-purple-700 rounded-xl flex flex-col items-center justify-center p-2 text-center">
                <span className="text-xl font-black text-white leading-none">
                  {e.day}
                </span>
                <span className="text-[9px] font-bold text-purple-200 uppercase tracking-wider">
                  {e.month}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-[#e8e2f8] text-sm mb-1">{e.title}</h3>
                <p className="text-xs text-gray-500">{e.detail}</p>
              </div>
            </div>
          ))}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white/[.03] border border-purple-500/12 rounded-2xl p-6 text-center hover:border-purple-500/30 transition-colors"
            >
              <div className="w-20 h-20 rounded-full bg-purple-900/60 border-2 border-purple-500/30 flex items-center justify-center text-2xl font-black text-purple-300 mx-auto mb-4">
                {member.initials}
              </div>
              <h3 className="font-bold text-white text-base mb-1">{member.name}</h3>
              <div className="text-[10px] font-black text-purple-500 uppercase tracking-widest mb-3">
                {member.role}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed mb-3">{member.bio}</p>
              {member.link && (
                <a
                  href={member.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-purple-400 hover:text-purple-300 font-bold underline"
                >
                  View portfolio →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-purple-500/10 py-8 px-6 text-center">
        <div className="text-xs text-gray-600 mb-2">
          © {new Date().getFullYear()} EmpowerBros · Founded by Christopher
          Chisi · Lilongwe, Malawi
        </div>
        <div className="text-[11px] text-purple-700">
          If you are in crisis, please{" "}
          <Link href="/resources" className="text-purple-500 underline">
            reach out for help
          </Link>{" "}
          — you are not alone.
        </div>
      </footer>
    </main>
  );
}