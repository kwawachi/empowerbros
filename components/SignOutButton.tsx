// components/SignOutButton.tsx
"use client";

import { useRouter } from "next/navigation";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    // Clear session cookie by logging out
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="px-4 py-2 text-sm font-bold text-purple-300 border border-purple-500/30 rounded-full hover:border-purple-400/60 hover:text-purple-200 transition-colors"
    >
      Sign Out
    </button>
  );
}