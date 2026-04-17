// app/reset-password/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setError("Invalid or missing reset token. Please request a new password reset.");
    }
  }, [token]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!password || !confirmPassword) {
      setError("Both fields are required.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setSuccess(true);
        setTimeout(() => router.push("/login"), 2000);
      }
    } catch (err) {
      setError("Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <main className="min-h-screen bg-[#09070f] flex items-center justify-center px-4">
        <div className="w-full max-w-sm text-center">
          <div className="flex items-center gap-3 justify-center mb-8">
            <div className="w-9 h-9 bg-purple-700 rounded-full flex items-center justify-center font-black text-white text-base">
              E
            </div>
            <span className="font-extrabold text-lg text-purple-300 tracking-tight">
              EmpowerBros
            </span>
          </div>
          <p className="text-sm text-red-400">Invalid or missing reset token.</p>
          <Link href="/forgot-password" className="text-purple-400 hover:text-purple-300 font-bold text-sm mt-4 inline-block">
            Request a new reset link
          </Link>
        </div>
      </main>
    );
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
            Create a new password
          </h1>
          <p className="text-xs text-gray-500 mb-6">
            Enter a strong password to secure your account.
          </p>

          {success ? (
            <div className="text-center">
              <p className="text-sm text-green-400 mb-4">
                ✓ Password reset successfully! Redirecting to login...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-500/40 outline-none focus:border-purple-400/50 transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-500/40 outline-none focus:border-purple-400/50 transition-colors"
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
                className="w-full py-3 bg-purple-700 hover:bg-purple-600 text-white font-black text-sm rounded-full transition-colors disabled:opacity-40 mt-1"
              >
                {loading ? "Resetting…" : "Reset password"}
              </button>
            </form>
          )}

          <p className="text-xs text-gray-600 text-center mt-5">
            <Link href="/login" className="text-purple-400 hover:text-purple-300 font-bold">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
