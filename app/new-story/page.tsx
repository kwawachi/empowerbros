// app/new-story/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function NewStoryPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", content: "", tag: "", location: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/stories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (res.status === 401) {
      router.push("/login?callbackUrl=/new-story");
    } else if (!res.ok) {
      setError(data.error || "Could not save your story. Please try again.");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="min-h-screen bg-[#0b2e21]">
      {/* Nav */}
      <nav className="border-b border-emerald-500/15 px-4 md:px-6 bg-[#0f3d2b]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex h-16 items-center justify-between max-w-3xl mx-auto">
          <Link href="/" className="flex items-center">
            <Image src="/brand/logo-mark.png" alt="" width={40} height={48} className="h-10 w-auto" priority />
            <span className="ml-2 font-display font-extrabold text-lg text-white">EmpowerBros</span>
          </Link>
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 border border-emerald-500/20 hover:border-emerald-400/40 rounded-full px-4 py-2 transition-all"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="text-[10px] font-black text-emerald-500 tracking-[.16em] uppercase mb-2">Share your story</div>
          <h1 className="text-2xl font-black text-white tracking-tight">Your voice matters</h1>
          <p className="text-gray-500 text-sm mt-2 leading-relaxed">
            Write as much or as little as feels right. This is a safe space.
          </p>
        </div>

        {/* Safe space notice */}
        <div className="bg-emerald-950/30 border border-emerald-500/15 rounded-2xl px-5 py-4 mb-6 flex gap-3">
          <span className="text-emerald-400 text-base flex-shrink-0 mt-0.5">✦</span>
          <p className="text-xs text-emerald-300/70 leading-relaxed">
            <strong className="text-emerald-300">You are safe here.</strong> Stories are reviewed before being shared with the community. There is no wrong way to tell your story.
          </p>
        </div>

        {/* Form */}
        <div className="bg-[#0f3d2b] border border-emerald-500/15 rounded-2xl p-7">
          {error && (
            <div className="mb-5 bg-red-950/30 border border-red-500/20 text-red-400 text-xs rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1.5">
                Story title
              </label>
              <input
                type="text"
                placeholder="Give your story a title…"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1.5">
                  Category / tag
                </label>
                <input
                  type="text"
                  placeholder="e.g. Anxiety, Recovery…"
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1.5">
                  Location (optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lilongwe"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1.5">
                Your story
              </label>
              <textarea
                placeholder="Share what is on your mind. Write about a challenge you faced, something you learned, or how you are feeling today…"
                required
                rows={10}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-4 py-3 text-sm text-white placeholder-emerald-500/30 outline-none focus:border-emerald-400/50 transition-colors resize-none leading-relaxed"
              />
              <p className="text-[10px] text-emerald-500/40 mt-1.5 text-right">
                {form.content.length} characters
              </p>
            </div>

            <div className="flex gap-3 pt-1">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-black text-sm rounded-full transition-colors disabled:opacity-40"
              >
                {loading ? "Saving…" : "Publish story"}
              </button>
              <Link
                href="/dashboard"
                className="px-6 py-3 bg-white/5 border border-emerald-500/20 text-emerald-400 font-bold text-sm rounded-full hover:bg-emerald-900/20 transition-colors text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
