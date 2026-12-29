// app/new-story/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const fieldClass =
  "w-full min-w-0 rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-muted-ink/80 transition-colors hover:border-muted-ink/40 focus:border-forest-700";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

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
    <main className="min-h-screen overflow-x-clip bg-paper text-ink [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-forest-700">
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[env(safe-area-inset-top)] backdrop-blur md:px-6">
        <div className="mx-auto flex h-14 sm:h-15 max-w-3xl items-center justify-between gap-4">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5 rounded" aria-label="EmpowerBros home">
            <Image src="/brand/logo-mark.png" alt="" width={40} height={48} className="h-9 w-auto" priority />
            <span className="text-lg font-semibold tracking-tight text-ink">EmpowerBros</span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900 hover:underline underline-offset-2"
          >
            <span aria-hidden="true">&larr;</span>
            Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-2xl pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-8 sm:pt-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
        <div className="mb-8">
          <p className="eyebrow">Share your story</p>
          <h1 className="text-[clamp(1.6rem,1.25rem+1.6vw,1.875rem)] font-semibold tracking-tight text-ink">Your voice matters</h1>
          <p className="mt-2 text-base font-light leading-relaxed text-muted-ink">
            Write as much or as little as feels right. This is a safe space.
          </p>
        </div>

        <div className="mb-6 border-l-2 border-forest-700 bg-mint-50 px-4 py-3">
          <p className="text-[15px] sm:text-sm leading-relaxed text-muted-ink">
            <strong className="font-medium text-ink">You are safe here.</strong> Stories are reviewed before being shared with the community. There is no wrong way to tell your story.
          </p>
        </div>

        <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
          {error && (
            <p role="alert" className="mb-5 rounded-lg border border-crisis/20 bg-crisis/5 px-3 py-2.5 text-sm text-crisis">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="story-title" className={labelClass}>
                Story title
              </label>
              <input
                id="story-title"
                type="text"
                placeholder="Give your story a title…"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={`${fieldClass} h-11`}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="story-tag" className={labelClass}>
                  Category or tag
                </label>
                <input
                  id="story-tag"
                  type="text"
                  placeholder="e.g. Anxiety, Recovery…"
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  className={`${fieldClass} h-11`}
                />
              </div>
              <div>
                <label htmlFor="story-location" className={labelClass}>
                  Location <span className="font-light text-muted-ink">(optional)</span>
                </label>
                <input
                  id="story-location"
                  type="text"
                  placeholder="e.g. Lilongwe"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className={`${fieldClass} h-11`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="story-content" className={labelClass}>
                Your story
              </label>
              <textarea
                id="story-content"
                aria-describedby="story-count"
                placeholder="Share what is on your mind. Write about a challenge you faced, something you learned, or how you are feeling today…"
                required
                rows={8}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className={`${fieldClass} resize-y py-2.5 leading-relaxed`}
              />
              <p id="story-count" className="mt-1.5 text-right text-xs text-muted-ink">
                {form.content.length} characters
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <button type="submit" disabled={loading} className="btn !h-11">
                {loading ? "Saving…" : "Publish story"}
              </button>
              <Link
                href="/dashboard"
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted-ink hover:text-ink hover:underline underline-offset-2"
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
