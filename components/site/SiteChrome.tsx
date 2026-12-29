// components/site/SiteChrome.tsx
// Header, crisis strip and footer shared by the public pages.
// Lean chrome: black crisis strip and footer, plain text nav, no pill buttons.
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

const WRAP = "max-w-[68rem] mx-auto px-5";

export function CrisisStrip() {
  const lifeline = CRISIS_LINES.lifeline.phones[0];
  const child = CRISIS_LINES.child.phones[0];
  const police = CRISIS_LINES.police.phones[0];
  return (
    <div className="bg-ink text-[#e6f4ec] text-[13.5px]">
      <div className={`${WRAP} py-2 flex flex-wrap items-center gap-x-4 gap-y-1 justify-between`}>
        <p>
          <span className="font-medium text-white">Need to talk now?</span> Lifeline Malawi{" "}
          <a className="font-semibold text-white underline underline-offset-2" href={telHref(lifeline)}>
            {lifeline}
          </a>
          <span className="mx-1.5 text-white/40" aria-hidden>·</span>
          Under 18, dial{" "}
          <a className="font-semibold text-white underline underline-offset-2" href={telHref(child)}>
            {child}
          </a>{" "}
          (free)
          <span className="mx-1.5 text-white/40" aria-hidden>·</span>
          Danger now, call{" "}
          <a className="font-semibold text-white underline underline-offset-2" href={telHref(police)}>
            {police}
          </a>
        </p>
        <Link href="/get-help" className="font-medium text-mint-200 hover:text-white underline-offset-2 hover:underline">
          All support services
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-line">
      <div className={`${WRAP} h-[60px] flex items-center justify-between gap-4`}>
        <Link href="/" className="flex items-center gap-2.5 shrink-0 text-ink no-underline" aria-label="EmpowerBros home">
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

        <div className="flex items-center gap-4 text-[0.92rem]">
          <Link href="/login" className="hidden sm:inline font-medium text-forest-700 hover:text-forest-900 hover:underline underline-offset-4">
            Sign in
          </Link>
          <Link href="/register" className="go">
            Join
          </Link>
          <details className="lg:hidden relative">
            <summary
              className="list-none [&::-webkit-details-marker]:hidden cursor-pointer min-h-11 min-w-11 -mr-2 px-2 inline-flex items-center gap-1.5 text-ink font-medium"
              aria-label="Open menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden>
                <path d="M4 8h16M4 16h16" />
              </svg>
              <span className="hidden sm:inline">Menu</span>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 mt-2 w-56 bg-paper border border-line rounded-lg shadow-sm py-1">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`flex items-center min-h-11 px-4 text-[0.95rem] hover:bg-mint-50 ${
                    n.href === "/get-help" ? "font-medium text-crisis" : "text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
              <Link href="/login" className="flex items-center min-h-11 px-4 text-[0.95rem] text-forest-700 border-t border-line hover:bg-mint-50">
                Sign in
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const lifeline = CRISIS_LINES.lifeline.phones[0];
  const child = CRISIS_LINES.child.phones[0];
  const police = CRISIS_LINES.police.phones[0];
  const link = "text-[#e8e8e8] hover:text-white hover:underline underline-offset-4";
  const strong = "font-semibold text-white underline underline-offset-2";
  return (
    <footer className="bg-ink text-[#cfcfcf] text-[0.9rem]">
      <div className={`${WRAP} pt-12 pb-6`}>
        <div className="grid gap-8 grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white font-semibold text-[1.1rem]">
              <Image src="/brand/logo-mark.png" alt="" width={27} height={32} className="h-8 w-auto" />
              EmpowerBros
            </Link>
            <p className="mt-3 max-w-xs leading-relaxed">Peer-led mental health support for young people in Lilongwe, Malawi.</p>
          </div>
          <div>
            <h3 className="!text-white text-[0.9rem] font-medium mb-2">Explore</h3>
            <ul className="leading-8">
              <li><Link className={link} href="/#about">About</Link></li>
              <li><Link className={link} href="/#programmes">What we do</Link></li>
              <li><Link className={link} href="/#empower-ai">Empower AI</Link></li>
              <li><Link className={link} href="/#resources">Brochure and banner</Link></li>
              <li><Link className={link} href="/#team">Team</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="!text-white text-[0.9rem] font-medium mb-2">Connect</h3>
            <ul className="leading-8">
              <li><a className={link} href="mailto:empowerbrosmw@gmail.com">empowerbrosmw@<wbr />gmail.com</a></li>
              <li><a className={link} href="https://instagram.com/EmpowerBros_" target="_blank" rel="noopener noreferrer">Instagram @empowerbros_</a></li>
              <li><a className={link} href="https://www.facebook.com/profile.php?id=100064076948717" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="!text-white text-[0.9rem] font-medium mb-2">In crisis right now?</h3>
            <p className="leading-relaxed">
              Call Lifeline Malawi on <a className={strong} href={telHref(lifeline)}>{lifeline}</a>, dial{" "}
              <a className={strong} href={telHref(child)}>{child}</a> if you are under 18, or call the police on{" "}
              <a className={strong} href={telHref(police)}>{police}</a>.
            </p>
            <Link href="/get-help" className="go go-light mt-3 text-[0.88rem]">
              See every support service
            </Link>
          </div>
        </div>
        <div className="mt-10 pt-4 border-t border-white/10 flex flex-wrap justify-between gap-2 text-[0.8rem]">
          <span>© {new Date().getFullYear()} EmpowerBros · Lilongwe, Malawi</span>
          <span>Empower AI is a peer support tool, not a substitute for professional care.</span>
        </div>
      </div>
    </footer>
  );
}
