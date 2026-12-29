// app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

// Lean light auth look: paper page, white card, thin line border
const shell =
  "min-h-screen min-h-dvh bg-paper text-ink flex items-center justify-center pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-12 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-forest-700";
const fieldClass =
  "w-full h-11 rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-muted-ink/80 transition-colors hover:border-muted-ink/40 focus:border-forest-700";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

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
    <main className={shell}>
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-6 sm:mb-8 flex w-fit min-h-11 items-center gap-2.5 rounded" aria-label="EmpowerBros home">
          <Image src="/brand/logo-mark.png" alt="" width={40} height={48} priority className="h-10 w-auto" />
          <span className="text-lg font-semibold tracking-tight text-ink">EmpowerBros</span>
        </Link>

        <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h1 className="text-[clamp(1.4rem,1.2rem+1vw,1.5rem)] font-semibold tracking-tight text-ink">Welcome back</h1>
          <p className="mt-1.5 text-[15px] sm:text-sm font-light text-muted-ink">
            Sign in to chat with Empower AI, share stories and join events.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label htmlFor="login-email" className={labelClass}>
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <label htmlFor="login-password" className="text-sm font-medium text-ink">
                  Password
                </label>
                <Link href="/forgot-password" className="relative text-sm text-forest-700 after:absolute after:-inset-x-2 after:-inset-y-3 hover:text-forest-900 hover:underline underline-offset-2">
                  Forgot it?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={fieldClass}
              />
            </div>

            {error && (
              <p role="alert" className="rounded-lg border border-crisis/20 bg-crisis/5 px-3 py-2.5 text-sm text-crisis">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn mt-1 !h-11 w-full sm:w-auto sm:self-start">
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-[15px] sm:text-sm text-muted-ink">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="go min-h-11">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
