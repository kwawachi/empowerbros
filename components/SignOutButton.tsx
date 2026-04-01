// components/SignOutButton.tsx
"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm text-emerald-600 hover:text-emerald-800 font-medium transition-colors"
    >
      Sign out
    </button>
  );
}