// app/forgot-password/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const shell =
  "min-h-screen bg-paper text-ink flex items-center justify-center px-4 py-12 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-forest-700";
const fieldClass =
  "w-full h-11 rounded-lg border border-line bg-white px-3 text-[15px] text-ink placeholder:text-muted-ink/80 transition-colors hover:border-muted-ink/40 focus:border-forest-700";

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
    <main className={shell}>
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-8 flex w-fit items-center gap-2.5 rounded" aria-label="EmpowerBros home">
          <Image src="/brand/logo-mark.png" alt="" width={40} height={48} priority className="h-10 w-auto" />
          <span className="text-lg font-semibold tracking-tight text-ink">EmpowerBros</span>
        </Link>

        <div className="rounded-xl border border-line bg-white p-7 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Reset your password</h1>
          <p className="mt-1.5 text-sm font-light text-muted-ink">
            Enter your email and we&apos;ll send you a link to create a new password.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="forgot-email" className="mb-1.5 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-crisis/20 bg-crisis/5 px-3 py-2.5 text-sm text-crisis">
                {error}
              </p>
            )}

            {message && (
              <p role="status" className="rounded-lg border border-mint-200 bg-mint-50 px-3 py-2.5 text-sm text-forest-900">
                {message}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn mt-1 h-11 w-full sm:w-auto sm:self-start">
              {loading ? "Sending…" : "Send reset link"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-muted-ink">
          Remember your password?{" "}
          <Link href="/login" className="go">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
