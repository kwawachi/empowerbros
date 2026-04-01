// app/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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
    router.push("/");
    router.refresh();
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
            Join EmpowerBros
          </h1>
          <p className="text-xs text-gray-500 mb-6">
            Free forever. Your story matters.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { name: "name", label: "Full name", type: "text", placeholder: "Your name" },
              { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
              { name: "password", label: "Password", type: "password", placeholder: "Min. 6 characters" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest block mb-1.5">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  required
                  value={form[field.name as keyof typeof form]}
                  onChange={onChange}
                  placeholder={field.placeholder}
                  className="w-full bg-white/5 border border-purple-500/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-purple-500/40 outline-none focus:border-purple-400/50 transition-colors"
                />
              </div>
            ))}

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
              {loading ? "Creating account…" : "Create free account"}
            </button>
          </form>

          <p className="text-xs text-gray-600 text-center mt-5">
            Already have an account?{" "}
            <Link href="/login" className="text-purple-400 hover:text-purple-300 font-bold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}