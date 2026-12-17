// components/AuthButtons.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SignOutButton from "./SignOutButton";

export default function AuthButtons() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user has a session
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/session");
        const data = await res.json();
        setIsLoggedIn(!!data.user);
      } catch {
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  if (loading) {
    return null;
  }

  if (isLoggedIn) {
    return <SignOutButton />;
  }

  return (
    <>
      <Link
        href="/login"
        className="px-4 py-2 text-xs font-bold text-emerald-300 border border-emerald-500/30 rounded-full hover:border-emerald-400/60 transition-colors ml-2"
      >
        Sign in
      </Link>
      <Link
        href="/register"
        className="px-4 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white rounded-full transition-colors"
      >
        Sign Up
      </Link>
    </>
  );
}
