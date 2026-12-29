"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const shell =
  "min-h-screen min-h-dvh bg-paper text-ink flex items-center justify-center pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-12 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-forest-700";
const fieldClass =
  "w-full h-11 rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-muted-ink/80 transition-colors hover:border-muted-ink/40 focus:border-forest-700";

function Brand() {
  return (
    <Link href="/" className="mx-auto mb-6 sm:mb-8 flex w-fit min-h-11 items-center gap-2.5 rounded" aria-label="EmpowerBros home">
      <Image src="/brand/logo-mark.png" alt="" width={40} height={48} priority className="h-10 w-auto" />
      <span className="text-lg font-semibold tracking-tight text-ink">EmpowerBros</span>
    </Link>
  );
}

export default function ResetPasswordClient() {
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
    } catch {
      setError("Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <main className={shell}>
        <div className="w-full max-w-sm">
          <Brand />
          <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
            <h1 className="text-[clamp(1.4rem,1.2rem+1vw,1.5rem)] font-semibold tracking-tight text-ink">This link does not work</h1>
            <p role="alert" className="mt-1.5 text-sm text-crisis">
              Invalid or missing reset token.
            </p>
            <p className="mt-5 text-sm">
              <Link href="/forgot-password" className="go min-h-11">
                Request a new reset link
              </Link>
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={shell}>
      <div className="w-full max-w-sm">
        <Brand />

        <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h1 className="text-[clamp(1.4rem,1.2rem+1vw,1.5rem)] font-semibold tracking-tight text-ink">Create a new password</h1>
          <p className="mt-1.5 text-[15px] sm:text-sm font-light text-muted-ink">
            Choose a strong password to keep your account safe.
          </p>

          {success ? (
            <p role="status" className="mt-6 rounded-lg border border-mint-200 bg-mint-50 px-3 py-2.5 text-sm text-forest-900">
              Password reset. Taking you to sign in…
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="reset-password" className="mb-1.5 block text-sm font-medium text-ink">
                  New password
                </label>
                <input
                  id="reset-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="reset-confirm" className="mb-1.5 block text-sm font-medium text-ink">
                  Confirm password
                </label>
                <input
                  id="reset-confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Type it again"
                  className={fieldClass}
                />
              </div>

              {error && (
                <p role="alert" className="rounded-lg border border-crisis/20 bg-crisis/5 px-3 py-2.5 text-sm text-crisis">
                  {error}
                </p>
              )}

              <button type="submit" disabled={loading} className="btn mt-1 !h-11 w-full sm:w-auto sm:self-start">
                {loading ? "Resetting…" : "Reset password"}
              </button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-sm">
          <Link href="/login" className="go min-h-11">
            Back to sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
