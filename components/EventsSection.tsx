"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

type Event = { day: string; month: string; title: string; detail: string };

function EventModal({ eventTitle, onClose }: { eventTitle: string; onClose: () => void }) {
  const EVENTS_LIST = [
    "Peer Support Circle",
    "Sports for Mental Health",
    "Mental Health Awareness Month Recap",
    "Opening Applications for Peer Counsellor Training",
  ];

  const [form, setForm] = useState({
    name: "", surname: "", age: "", contact: "",
    event: eventTitle === "Sponsorship" ? "Sponsorship" : eventTitle,
    sponsorship: eventTitle === "Sponsorship",
  });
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
      if (!res.ok) {
        const d = await res.json();
        setError(d.error || "Failed. Please try again.");
      } else {
        setDone(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md bg-[#0f3d2b] border border-emerald-500/20 rounded-2xl p-7 shadow-2xl shadow-emerald-950/60">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-[10px] font-black text-emerald-500 tracking-[.16em] uppercase mb-1">Register interest</div>
            <h3 className="font-black text-white text-base leading-tight">Join the event</h3>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-white hover:bg-white/5 rounded-full transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {done ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-700/30 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4 text-xl">✦</div>
            <p className="font-bold text-white mb-1">You are registered!</p>
            <p className="text-xs text-gray-500 mb-5">We will be in touch with details closer to the event.</p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm rounded-full transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">First name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="First name"
                  className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">Surname</label>
                <input
                  required
                  value={form.surname}
                  onChange={(e) => setForm({ ...form, surname: e.target.value })}
                  placeholder="Surname"
                  className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">Age</label>
                <input
                  type="number"
                  min="10"
                  max="99"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  placeholder="Your age"
                  className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">Contact</label>
                <input
                  required
                  value={form.contact}
                  onChange={(e) => setForm({ ...form, contact: e.target.value })}
                  placeholder="Phone or email"
                  className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-3 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">Event</label>
              <select
                title="Select event"
                value={form.event}
                onChange={(e) => setForm({ ...form, event: e.target.value, sponsorship: e.target.value === "Sponsorship" })}
                className="w-full bg-[#0f3d2b] border border-emerald-500/20 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-400/50 transition-colors"
              >
                {EVENTS_LIST.map((ev) => <option key={ev} value={ev}>{ev}</option>)}
                <option value="Sponsorship">Interested in Sponsorship</option>
              </select>
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div
                className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${form.sponsorship ? "bg-emerald-600 border-emerald-500" : "border-emerald-500/30 bg-white/5"}`}
                onClick={() => setForm({ ...form, sponsorship: !form.sponsorship, event: !form.sponsorship ? "Sponsorship" : EVENTS_LIST[0] })}
              >
                {form.sponsorship && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                )}
              </div>
              <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">I am interested in sponsoring EmpowerBros</span>
            </label>
            {error && (
              <p className="text-xs text-red-400 bg-red-950/30 border border-red-500/20 rounded-xl px-3 py-2.5">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-black text-sm rounded-full transition-colors disabled:opacity-40 mt-1"
            >
              {loading ? "Submitting…" : "Register interest"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function AuthGateModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-sm bg-[#0f3d2b] border border-emerald-500/20 rounded-2xl p-7 shadow-2xl shadow-emerald-950/60 text-center">
        <div className="w-12 h-12 bg-emerald-900/50 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h3 className="font-black text-white text-base mb-1">Sign in to register</h3>
        <p className="text-xs text-emerald-400 mb-6 leading-relaxed">
          Create a free account or sign in to register your interest for this event.
        </p>
        <div className="flex gap-2 justify-center mb-4">
          <Link
            href="/register"
            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold rounded-full transition-colors"
          >
            Sign Up Free
          </Link>
          <Link
            href="/login"
            className="px-5 py-2.5 border border-emerald-500/40 hover:border-emerald-400/60 text-emerald-300 text-xs font-bold rounded-full transition-colors"
          >
            Sign In
          </Link>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}

export default function EventsSection({ events, requireAuth }: { events: Event[]; requireAuth?: boolean }) {
  const [activeEvent, setActiveEvent] = useState<string | null>(null);
  const [showAuthGate, setShowAuthGate] = useState(false);
  const { data: session, status } = useSession();

  function handleInterested(eventTitle: string) {
    if (requireAuth && status !== "loading" && !session) {
      setShowAuthGate(true);
    } else {
      setActiveEvent(eventTitle);
    }
  }

  return (
    <section className="mb-16">
      {activeEvent !== null && (
        <EventModal eventTitle={activeEvent} onClose={() => setActiveEvent(null)} />
      )}
      {showAuthGate && (
        <AuthGateModal onClose={() => setShowAuthGate(false)} />
      )}

      <h3 className="text-white font-bold text-xl mt-8 mb-4">Events this year</h3>

      <div className="flex flex-col gap-4">
        {events.map((event) => (
          <div
            key={event.title}
            className="flex gap-5 bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-5 hover:border-emerald-400/40 transition-colors group"
          >
            <div className="min-w-[52px] bg-emerald-700 group-hover:bg-emerald-600 rounded-xl flex flex-col items-center justify-center p-2 text-center flex-shrink-0 transition-colors">
              <span className="text-xl font-black text-white leading-none">{event.day}</span>
              <span className="text-[9px] font-bold text-emerald-200 uppercase tracking-wider">{event.month}</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h3 className="text-white font-bold text-base mb-1">{event.title}</h3>
              <p className="text-emerald-400 text-sm">{event.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => handleInterested(event.title)}
              className="flex-shrink-0 self-center flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 border border-emerald-500/25 hover:border-emerald-400/60 hover:bg-emerald-900/20 rounded-full px-4 py-2 transition-all duration-200"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Interested
            </button>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => handleInterested("Sponsorship")}
          className="inline-flex items-center gap-2 text-xs text-emerald-500 hover:text-emerald-300 border border-emerald-500/15 hover:border-emerald-500/40 rounded-full px-5 py-2.5 transition-all"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          Interested in sponsoring EmpowerBros?
        </button>
      </div>
    </section>
  );
}
