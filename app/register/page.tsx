// app/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const shell =
  "min-h-screen min-h-dvh bg-paper text-ink flex items-center justify-center pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:py-12 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-forest-700";
const fieldClass =
  "w-full h-11 rounded-lg border border-line bg-white px-3 text-base text-ink placeholder:text-muted-ink/80 transition-colors hover:border-muted-ink/40 focus:border-forest-700";

const FIELDS = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
  { name: "password", label: "Password", type: "password", placeholder: "Min. 6 characters", autoComplete: "new-password" },
] as const;

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }

    // Auto sign-in after register
    const { signIn } = await import("next-auth/react");
    await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className={shell}>
      <div className="w-full max-w-sm">
        <Link href="/" className="mx-auto mb-6 sm:mb-8 flex w-fit min-h-11 items-center gap-2.5 rounded" aria-label="EmpowerBros home">
          <Image src="/brand/logo-mark.png" alt="" width={40} height={48} priority className="h-10 w-auto" />
          <span className="text-lg font-semibold tracking-tight text-ink">EmpowerBros</span>
        </Link>

        <div className="rounded-xl border border-line bg-white p-6 sm:p-8">
          <h1 className="text-[clamp(1.4rem,1.2rem+1vw,1.5rem)] font-semibold tracking-tight text-ink">Create your account</h1>
          <p className="mt-1.5 text-[15px] sm:text-sm font-light text-muted-ink">Free, always. Your story matters.</p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            {FIELDS.map((field) => (
              <div key={field.name}>
                <label htmlFor={`register-${field.name}`} className="mb-1.5 block text-sm font-medium text-ink">
                  {field.label}
                </label>
                <input
                  id={`register-${field.name}`}
                  type={field.type}
                  name={field.name}
                  autoComplete={field.autoComplete}
                  required
                  value={form[field.name]}
                  onChange={onChange}
                  placeholder={field.placeholder}
                  className={fieldClass}
                />
              </div>
            ))}

            {error && (
              <p role="alert" className="rounded-lg border border-crisis/20 bg-crisis/5 px-3 py-2.5 text-sm text-crisis">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn mt-1 !h-11 w-full sm:w-auto sm:self-start">
              {loading ? "Creating account…" : "Sign up"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-[15px] sm:text-sm text-muted-ink">
          Already have an account?{" "}
          <Link href="/login" className="go min-h-11">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
