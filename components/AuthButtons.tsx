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
    <div className="flex items-center gap-5 text-sm">
      <Link
        href="/login"
        className="inline-flex min-h-11 items-center font-medium text-ink hover:text-forest-900 hover:underline underline-offset-2"
      >
        Sign in
      </Link>
      <Link href="/register" className="go min-h-11">
        Join free
      </Link>
    </div>
  );
}
