// app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An error occurred during login.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0b2e21] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-3 justify-center mb-8">
          <a href="/" className="flex items-center gap-3"><img src="/brand/logo-mark.png" alt="" className="h-12 w-auto" /><span className="font-display font-extrabold text-xl text-white tracking-tight">EmpowerBros</span></a>
        </div>

        <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-2xl p-8">
          <h1 className="text-xl font-black text-white mb-1 tracking-tight">
            Welcome back
          </h1>
          <p className="text-xs text-gray-500 mb-6">
            Sign in to chat with Empower AI, share stories and join events.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-emerald-500/40 outline-none focus:border-emerald-400/50 transition-colors"
              />
            </div>

            <div>
              <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-emerald-500/40 outline-none focus:border-emerald-400/50 transition-colors"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-900/20 border border-red-500/20 rounded-xl px-4 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-black text-sm rounded-full transition-colors disabled:opacity-40 mt-1"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="text-xs text-gray-600 text-center mt-3">
            <Link href="/forgot-password" className="text-emerald-400 hover:text-emerald-300 font-bold">
              Forgot your password?
            </Link>
          </p>

          <p className="text-xs text-gray-600 text-center mt-5">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-emerald-400 hover:text-emerald-300 font-bold">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}