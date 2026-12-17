// components/site/SiteChrome.tsx
// Header, crisis strip and footer shared by the public pages.
import Image from "next/image";
import Link from "next/link";
import { CRISIS_LINES, telHref } from "@/lib/helplines";

const NAV = [
  { href: "/#about", label: "About" },
  { href: "/#programmes", label: "What we do" },
  { href: "/#empower-ai", label: "Empower AI" },
  { href: "/#events", label: "Events" },
  { href: "/#shop", label: "Wear the brand" },
  { href: "/get-help", label: "Get help" },
];

export function CrisisStrip() {
  return (
    <div className="bg-forest-950 text-mint-50 text-[13px]">
      <div className="max-w-6xl mx-auto px-5 py-2 flex flex-wrap items-center gap-x-4 gap-y-1 justify-center sm:justify-between">
        <p>
          <span className="font-semibold text-white">Need to talk now?</span>{" "}
          Lifeline Malawi{" "}
          <a className="underline underline-offset-2 font-semibold text-white" href={telHref(CRISIS_LINES.lifeline.phones[0])}>
            {CRISIS_LINES.lifeline.phones[0]}
          </a>
          <span className="mx-2 text-mint-400" aria-hidden>·</span>
          Under 18, dial{" "}
          <a className="underline underline-offset-2 font-semibold text-white" href="tel:116">116</a> (free)
          <span className="mx-2 text-mint-400" aria-hidden>·</span>
          Danger now, call{" "}
          <a className="underline underline-offset-2 font-semibold text-white" href="tel:997">997</a>
        </p>
        <Link href="/get-help" className="font-semibold text-mint-400 hover:text-white">
          All support services
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-forest-900/10">
      <div className="max-w-6xl mx-auto px-5 h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="EmpowerBros home">
          <Image src="/brand/logo-mark.png" alt="" width={44} height={53} priority className="h-11 w-auto" />
          <span className="font-display font-extrabold text-xl text-forest-900 tracking-tight">EmpowerBros</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={
                n.href === "/get-help"
                  ? "ml-1 px-3 py-2 rounded-full text-sm font-semibold text-ember-600 hover:bg-ember-500/10"
                  : "px-3 py-2 rounded-full text-sm font-medium text-ink/75 hover:text-forest-900 hover:bg-mint-50"
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden sm:inline-flex px-4 py-2 text-sm font-semibold text-forest-900 hover:underline underline-offset-4">
            Sign in
          </Link>
          <Link href="/register" className="inline-flex px-4 py-2.5 rounded-full bg-forest-700 hover:bg-forest-900 text-white text-sm font-semibold">
            Join free
          </Link>
          <details className="lg:hidden relative">
            <summary className="list-none cursor-pointer w-10 h-10 grid place-items-center rounded-full border border-forest-900/15" aria-label="Open menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white shadow-xl border border-forest-900/10 p-2">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-mint-50">
                  {n.label}
                </Link>
              ))}
              <Link href="/login" className="block px-3 py-2.5 rounded-xl text-sm font-medium hover:bg-mint-50">Sign in</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-forest-950 text-mint-50/80">
      <div className="max-w-6xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/brand/logo-mark.png" alt="" width={40} height={48} className="h-10 w-auto" />
            <span className="font-display font-extrabold text-xl text-white">EmpowerBros</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Peer-led mental health support for young people in Lilongwe, Malawi. Talk. Support. Grow.
          </p>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/#about">About us</Link></li>
            <li><Link className="hover:text-white" href="/#programmes">What we do</Link></li>
            <li><Link className="hover:text-white" href="/#empower-ai">Empower AI</Link></li>
            <li><Link className="hover:text-white" href="/#resources">Brochure and banner</Link></li>
            <li><Link className="hover:text-white" href="/#team">Our team</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-semibold mb-3 text-sm">Connect</h3>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white" href="mailto:empowerbrosmw@gmail.com">empowerbrosmw@gmail.com</a></li>
            <li><a className="hover:text-white" href="https://instagram.com/EmpowerBros_" target="_blank" rel="noopener noreferrer">Instagram @empowerbros_</a></li>
            <li><a className="hover:text-white" href="https://www.facebook.com/profile.php?id=100064076948717" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a className="hover:text-white" href="tel:+265997079810">0997 079 810</a></li>
          </ul>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
          <h3 className="text-white font-semibold mb-2 text-sm">In crisis right now?</h3>
          <p className="text-sm leading-relaxed">
            Call Lifeline Malawi on{" "}
            <a className="text-white font-semibold underline" href={telHref("0999 399 765")}>0999 399 765</a>, dial{" "}
            <a className="text-white font-semibold underline" href="tel:116">116</a> if you are under 18, or call the police on{" "}
            <a className="text-white font-semibold underline" href="tel:997">997</a>.
          </p>
          <Link href="/get-help" className="inline-block mt-3 text-sm font-semibold text-mint-400 hover:text-white">
            See every support service
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-5 text-xs flex flex-col sm:flex-row gap-2 justify-between">
          <span>© {new Date().getFullYear()} EmpowerBros · Lilongwe, Malawi</span>
          <span>Empower AI is a peer support tool, not a substitute for professional care.</span>
        </div>
      </div>
    </footer>
  );
}
