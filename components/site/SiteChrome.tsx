"use client";
// components/site/SiteChrome.tsx
// Header, crisis strip and footer shared by the public pages.
// Lean chrome: black crisis strip and footer, plain text nav, no pill buttons.
// Client component only for the mobile menu (closes on link tap, Escape and outside tap).
import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CRISIS_LINES, telHref } from "@/lib/helplines";

const NAV = [
  { href: "/#about", label: "About" },
  { href: "/#programmes", label: "What we do" },
  { href: "/#empower-ai", label: "Empower AI" },
  { href: "/#events", label: "Events" },
  { href: "/#shop", label: "Shop" },
  { href: "/get-help", label: "Get help" },
];

// 1.25rem side padding, widened by the notch / rounded-corner safe areas in landscape.
const PX = "pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))]";
const WRAP = `max-w-[68rem] mx-auto ${PX}`;

export function CrisisStrip() {
  const lifeline = CRISIS_LINES.lifeline.phones[0];
  const child = CRISIS_LINES.child.phones[0];
  const police = CRISIS_LINES.police.phones[0];
  // Inline links: vertical padding widens the tap area without changing the line layout.
  const num = "py-3 font-semibold text-white underline underline-offset-2 whitespace-nowrap";
  // Under 640px the extra words are hidden visually but still read by screen readers,
  // so the strip wraps in two lines at 360px and keeps all three numbers.
  const long = "max-sm:sr-only";
  const short = "sm:hidden";
  return (
    <div className="bg-ink text-[#e6f4ec] text-[14px] sm:text-[13.5px] leading-[1.45] pt-[env(safe-area-inset-top)]">
      <div className={`${WRAP} py-2 flex flex-wrap items-center gap-x-4 gap-y-1 justify-between`}>
        <p>
          <span className="font-medium text-white">
            Need to talk<span className={long}> now</span>?
          </span>{" "}
          Lifeline<span className={long}> Malawi</span>{" "}
          <a className={num} href={telHref(lifeline)}>
            {lifeline}
          </a>
          <span className="mx-1.5 text-white/40" aria-hidden>·</span>
          {/* Each label stays on the same line as its number. */}
          <span className="whitespace-nowrap">
            Under 18<span className={long}>, dial</span>
            <span className={short} aria-hidden>:</span>{" "}
            <a className={num} href={telHref(child)}>
              {child}
            </a>
            <span className={long}> (free)</span>
          </span>
          <span className="mx-1.5 text-white/40" aria-hidden>·</span>
          <span className="whitespace-nowrap">
            Danger<span className={long}> now, call</span>
            <span className={short} aria-hidden>:</span>{" "}
            <a className={num} href={telHref(police)}>
              {police}
            </a>
          </span>
        </p>
        <Link
          href="/get-help"
          className="max-sm:hidden inline-flex items-center min-h-8 font-medium text-mint-200 hover:text-white underline-offset-2 hover:underline"
        >
          All support services
        </Link>
      </div>
    </div>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    }
    function onDown(e: PointerEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const close = () => setOpen(false);
  const item = "flex items-center min-h-12 text-base border-b border-line last:border-b-0 hover:text-forest-700";

  return (
    // Not positioned: the panel is placed against the sticky header, full width.
    <div ref={wrapRef} className="lg:hidden">
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="cursor-pointer min-h-11 min-w-11 -mr-2 px-2 inline-flex items-center justify-center gap-1.5 text-ink font-medium bg-transparent border-0"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
        <span className="max-sm:sr-only">Menu</span>
      </button>
      <nav
        id={panelId}
        aria-label="Mobile"
        hidden={!open}
        className="absolute left-0 right-0 top-full bg-paper border-b border-line shadow-[0_8px_16px_-12px_rgba(0,0,0,.25)] max-h-[calc(100dvh-4rem)] overflow-y-auto"
      >
        <div className={`${WRAP} py-1`}>
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={close}
              className={`${item} ${n.href === "/get-help" ? "font-medium text-crisis" : "text-ink"}`}
            >
              {n.label}
            </Link>
          ))}
          <Link href="/login" onClick={close} className={`${item} font-medium text-forest-700`}>
            Sign in
          </Link>
        </div>
      </nav>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-line pt-[env(safe-area-inset-top)]">
      <div className={`${WRAP} h-14 sm:h-[60px] flex items-center justify-between gap-4`}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0 min-h-11 text-ink no-underline" aria-label="EmpowerBros home">
          <Image src="/brand/logo-mark.png" alt="" width={27} height={32} priority className="h-8 w-auto" />
          <span className="font-semibold text-[1.1rem] tracking-tight">EmpowerBros</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-6 text-[0.92rem]">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={
                n.href === "/get-help"
                  ? "font-medium text-crisis hover:underline underline-offset-4"
                  : "text-muted-ink hover:text-forest-900"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-[0.95rem] sm:text-[0.92rem]">
          <Link href="/login" className="hidden sm:inline font-medium text-forest-700 hover:text-forest-900 hover:underline underline-offset-4">
            Sign in
          </Link>
          <Link href="/register" className="go min-h-11">
            Join
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const lifeline = CRISIS_LINES.lifeline.phones[0];
  const child = CRISIS_LINES.child.phones[0];
  const police = CRISIS_LINES.police.phones[0];
  // 44px rows on phones, compact list on desktop.
  const link = "inline-flex items-center min-h-11 md:min-h-8 text-[#e8e8e8] hover:text-white hover:underline underline-offset-4";
  const strong = "py-3 font-semibold text-white underline underline-offset-2 whitespace-nowrap";
  return (
    <footer className="bg-ink text-[#cfcfcf] text-base md:text-[0.9rem]">
      <div className={`${WRAP} pt-12 pb-[max(1.5rem,env(safe-area-inset-bottom))]`}>
        <div className="grid gap-8 grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="min-[400px]:col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 min-h-11 text-white font-semibold text-[1.1rem]">
              <Image src="/brand/logo-mark.png" alt="" width={27} height={32} className="h-8 w-auto" />
              EmpowerBros
            </Link>
            <p className="mt-2 max-w-xs leading-relaxed">Peer-led mental health support for young people in Lilongwe, Malawi.</p>
          </div>
          <div>
            <h3 className="!text-white text-[0.9rem] font-medium mb-1">Explore</h3>
            <ul>
              <li><Link className={link} href="/#about">About</Link></li>
              <li><Link className={link} href="/#programmes">What we do</Link></li>
              <li><Link className={link} href="/#empower-ai">Empower AI</Link></li>
              <li><Link className={link} href="/#resources">Brochure and banner</Link></li>
              <li><Link className={link} href="/#team">Team</Link></li>
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="!text-white text-[0.9rem] font-medium mb-1">Connect</h3>
            <ul>
              <li><a className={`${link} [overflow-wrap:anywhere]`} href="mailto:empowerbrosmw@gmail.com">empowerbrosmw@<wbr />gmail.com</a></li>
              <li><a className={link} href="https://instagram.com/EmpowerBros_" target="_blank" rel="noopener noreferrer">Instagram @empowerbros_</a></li>
              <li><a className={link} href="https://www.facebook.com/profile.php?id=100064076948717" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            </ul>
          </div>
          <div className="min-[400px]:col-span-2 md:col-span-1">
            <h3 className="!text-white text-[0.9rem] font-medium mb-2">In crisis right now?</h3>
            <p className="leading-relaxed">
              Call Lifeline Malawi on <a className={strong} href={telHref(lifeline)}>{lifeline}</a>, dial{" "}
              <a className={strong} href={telHref(child)}>{child}</a> if you are under 18, or call the police on{" "}
              <a className={strong} href={telHref(police)}>{police}</a>.
            </p>
            <Link href="/get-help" className="go go-light mt-2 min-h-11 text-[0.95rem] md:text-[0.88rem]">
              See every support service
            </Link>
          </div>
        </div>
        <div className="mt-10 pt-4 border-t border-white/10 flex flex-wrap justify-between gap-2 text-[0.85rem] md:text-[0.8rem]">
          <span>© {new Date().getFullYear()} EmpowerBros · Lilongwe, Malawi</span>
          <span>Empower AI is a peer support tool, not a substitute for professional care.</span>
        </div>
      </div>
    </footer>
  );
}
