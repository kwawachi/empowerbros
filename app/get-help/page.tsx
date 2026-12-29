// app/get-help/page.tsx
// Public support directory. Never put this page behind sign-in.
import type { Metadata } from "next";
import Image from "next/image";
import { CrisisStrip, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { DIRECTORY, LAST_CHECKED, telHref } from "@/lib/helplines";

export const metadata: Metadata = {
  title: "Get help: mental health support in Malawi",
  description:
    "Free helplines, hospitals, support groups and student counselling for mental health in Malawi, including Lifeline Malawi, 116 and Zomba Mental Hospital.",
};

const costStyle: Record<string, string> = {
  Free: "text-forest-700",
  "Free for students": "text-forest-700",
  "Not published": "text-muted-ink",
  "Fee-based": "text-muted-ink",
};

// Text links with a tall tap area (44px) so numbers are easy to hit on a phone.
const tapLink = "go min-h-11 text-[15px]";

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function GetHelpPage() {
  return (
    <div className="site min-h-screen">
      <CrisisStrip />
      <SiteHeader />
      <main id="main">
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-5 py-14 md:py-16 grid md:grid-cols-[1.3fr_1fr] gap-10 md:gap-14 items-start">
            <div>
              <p className="eyebrow">Support in Malawi</p>
              <h1 className="text-4xl md:text-5xl leading-tight mb-4">Get help</h1>
              <p className="text-lg text-muted-ink max-w-xl leading-relaxed">
                You are not alone, and asking for help is a strong thing to do. These services across Malawi can listen,
                support and treat you. Free services are listed first.
              </p>
            </div>
            <div className="border-l-2 border-crisis pl-6">
              <h2 className="text-xl mb-1">In danger right now?</h2>
              <p className="text-[15px] text-muted-ink mb-3">Call the police or go to the nearest hospital.</p>
              <ul className="divide-y divide-line">
                <li>
                  <a
                    href="tel:997"
                    className="flex items-center gap-3 min-h-14 py-2 text-2xl font-semibold text-crisis hover:underline underline-offset-4"
                  >
                    <PhoneIcon className="shrink-0" />
                    <span>
                      Call 997 <span className="block text-sm font-normal text-muted-ink">Police emergency</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={telHref("0999 399 765")}
                    className="flex items-center gap-3 min-h-14 py-2 text-2xl font-semibold text-ink hover:underline underline-offset-4"
                  >
                    <PhoneIcon className="shrink-0" />
                    <span>
                      Lifeline 0999 399 765{" "}
                      <span className="block text-sm font-normal text-muted-ink">Free, to talk to someone</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <nav aria-label="Sections" className="border-b border-line sticky top-[61px] bg-paper/95 backdrop-blur z-30">
          <div className="max-w-6xl mx-auto px-5 flex gap-6 overflow-x-auto">
            {DIRECTORY.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="shrink-0 inline-flex items-center min-h-11 text-sm font-medium text-muted-ink hover:text-ink hover:underline underline-offset-4"
              >
                {c.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-5 py-12 md:py-16 space-y-16">
          {DIRECTORY.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-40" aria-labelledby={`${cat.id}-h`}>
              <h2 id={`${cat.id}-h`} className="text-2xl md:text-3xl mb-2">{cat.title}</h2>
              <p className="text-muted-ink mb-6 max-w-2xl">{cat.intro}</p>
              <ul className="border-t border-line">
                {cat.services.map((s) => (
                  <li key={s.name} className="border-b border-line py-6 grid md:grid-cols-[1.2fr_1fr] gap-x-10 gap-y-3">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                        <h3 className="text-lg leading-snug">{s.name}</h3>
                        <span className={`text-xs font-medium uppercase tracking-wider ${costStyle[s.cost]}`}>{s.cost}</span>
                      </div>
                      <p className="text-[15px] text-ink/85 mb-2">{s.forWhat}</p>
                      <dl className="text-sm text-muted-ink space-y-1">
                        <div><dt className="inline font-medium text-ink/80">Where: </dt><dd className="inline">{s.where}</dd></div>
                        {s.hours && <div><dt className="inline font-medium text-ink/80">Hours: </dt><dd className="inline">{s.hours}</dd></div>}
                        {s.email && (
                          <div>
                            <dt className="inline font-medium text-ink/80">Email: </dt>
                            <dd className="inline"><a className="text-forest-700 underline underline-offset-2" href={`mailto:${s.email}`}>{s.email}</a></dd>
                          </div>
                        )}
                        {s.note && <div>{s.note}</div>}
                      </dl>
                    </div>
                    <div className="flex flex-wrap content-start items-center gap-x-6 md:justify-end">
                      {s.phones.map((p) => (
                        <a key={p} href={telHref(p)} className={tapLink}>
                          Call {p}
                        </a>
                      ))}
                      {s.sms && (
                        <a href={`sms:+265${s.sms.replace(/\D/g, "").replace(/^0/, "")}`} className={tapLink}>
                          SMS {s.sms}
                        </a>
                      )}
                      {s.whatsapp && (
                        <a
                          href={`https://wa.me/265${s.whatsapp.replace(/\D/g, "").replace(/^0/, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={tapLink}
                        >
                          WhatsApp
                        </a>
                      )}
                      {s.web && (
                        <a href={s.web} target="_blank" rel="noopener noreferrer" className={tapLink}>
                          Website
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className="border-t border-line pt-10 grid md:grid-cols-[auto_1fr] gap-8 items-center" aria-labelledby="about-list-h">
            <Image src="/images/family.jpg" alt="A family sitting together on a bench" width={857} height={555} className="rounded-lg w-full md:w-72 h-auto" />
            <div>
              <h2 id="about-list-h" className="text-2xl mb-2">About this list</h2>
              <p className="text-muted-ink leading-relaxed">
                Last checked: {LAST_CHECKED}. Numbers come from each organisation&apos;s published contacts and trusted
                directories. Numbers in Malawi change often. If a number does not work, please tell us at{" "}
                <a className="text-forest-700 underline underline-offset-2" href="mailto:empowerbrosmw@gmail.com">empowerbrosmw@gmail.com</a>. Empower AI is a peer
                support chatbot, not a doctor or counsellor, and cannot help in an emergency.
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
