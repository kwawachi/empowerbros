// app/new-story/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewStoryPage() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", content: "" });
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
      // User not authenticated — redirect to login
      router.push("/login?callbackUrl=/new-story");
    } else if (!res.ok) {
      setError(data.error || "Could not save your story. Please try again.");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f4ef]">
      {/* Nav */}
      <nav className="bg-white border-b border-emerald-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">🌿</span>
            <span className="font-bold text-emerald-800">EmpowerBros</span>
          </Link>
          <Link
            href="/dashboard"
            className="text-sm text-emerald-600 hover:text-emerald-800 font-medium"
          >
            ← Back to dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#1a2e1a]">Share your story</h1>
          <p className="text-[#3d5c3d] text-sm mt-1">
            Your words matter. Write as much or as little as feels right. 💚
          </p>
        </div>

        {/* Encouragement card */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 mb-6 text-sm text-emerald-800">
          <strong>You're safe here.</strong> This is a private space for you and
          the EmpowerBros community. There is no wrong way to tell your story.
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-emerald-100 p-8 shadow-sm">
          {error && (
            <div className="mb-5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#1a2e1a] mb-1.5">
                Story title
              </label>
              <input
                type="text"
                placeholder="Give your story a title…"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-emerald-200 bg-[#f7f4ef] text-[#1a2e1a] placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1a2e1a] mb-1.5">
                Your story
              </label>
              <textarea
                placeholder="Share what's on your mind. You can write about a challenge you faced, something you learned, or how you're feeling today…"
                required
                rows={10}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-emerald-200 bg-[#f7f4ef] text-[#1a2e1a] placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm resize-none leading-relaxed"
              />
              <p className="text-xs text-emerald-400 mt-1.5">
                {form.content.length} characters
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 bg-emerald-700 text-white font-semibold rounded-full hover:bg-emerald-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Saving…" : "Publish story 💚"}
              </button>
              <Link
                href="/dashboard"
                className="px-6 py-3 bg-white border border-emerald-200 text-emerald-700 font-semibold rounded-full hover:bg-emerald-50 transition-colors text-center"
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