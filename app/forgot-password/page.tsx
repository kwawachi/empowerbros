// app/forgot-password/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setMessage(data.message);
        setEmail("");
      }
    } catch (err) {
      setError("Failed to send reset email. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#09070f] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-9 h-9 bg-purple-700 rounded-full flex items-center justify-center font-black text-white text-base">
            E
          </div>
          <span className="font-extrabold text-lg text-purple-300 tracking-tight">
            EmpowerBros
          </span>
        </div>

        <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-8">
          <h1 className="text-xl font-black text-white mb-1 tracking-tight">
            Reset your password
          </h1>
          <p className="text-xs text-gray-500 mb-6">
            Enter your email and we'll send you a link to create a new password.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-500/40 outline-none focus:border-purple-400/50 transition-colors"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-900/20 border border-red-500/20 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            {message && (
              <p className="text-xs text-green-400 bg-green-900/20 border border-green-500/20 rounded-xl px-4 py-2.5">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-purple-700 hover:bg-purple-600 text-white font-black text-sm rounded-full transition-colors disabled:opacity-40 mt-1"
            >
              {loading ? "Sending…" : "Send reset link"}
            </button>
          </form>

          <p className="text-xs text-gray-600 text-center mt-5">
            Remember your password?{" "}
            <Link href="/login" className="text-purple-400 hover:text-purple-300 font-bold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
