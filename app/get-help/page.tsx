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
  Free: "bg-mint-200 text-forest-900",
  "Free for students": "bg-mint-200 text-forest-900",
  "Not published": "bg-ink/5 text-ink/70",
  "Fee-based": "bg-ember-500/15 text-ember-600",
};

export default function GetHelpPage() {
  return (
    <div className="site min-h-screen">
      <CrisisStrip />
      <SiteHeader />
      <main id="main">
        <section className="bg-forest-700 text-white">
          <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-[1.3fr_1fr] gap-10 items-center">
            <div>
              <h1 className="font-display text-5xl font-extrabold leading-tight mb-4">Get help</h1>
              <p className="text-lg text-mint-50/85 max-w-xl leading-relaxed">
                You are not alone, and asking for help is a strong thing to do. These services across Malawi can listen,
                support and treat you. Free services are listed first.
              </p>
            </div>
            <div className="rounded-3xl bg-white text-ink p-6">
              <p className="font-display text-xl font-bold text-forest-900 mb-1">In danger right now?</p>
              <p className="text-[15px] text-ink/75 mb-4">Call the police or go to the nearest hospital.</p>
              <div className="flex flex-wrap gap-3">
                <a href="tel:997" className="rounded-full bg-ember-500 hover:bg-ember-600 text-white font-semibold px-6 py-3">Call 997</a>
                <a href={telHref("0999 399 765")} className="rounded-full bg-forest-700 hover:bg-forest-900 text-white font-semibold px-6 py-3">
                  Lifeline 0999 399 765
                </a>
              </div>
            </div>
          </div>
        </section>

        <nav aria-label="Sections" className="border-b border-forest-900/10 sticky top-[72px] bg-white/95 backdrop-blur z-30">
          <div className="max-w-6xl mx-auto px-5 py-3 flex gap-2 overflow-x-auto">
            {DIRECTORY.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full border border-forest-900/15 px-4 py-1.5 text-sm font-medium hover:bg-mint-50">
                {c.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-5 py-12 space-y-16">
          {DIRECTORY.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-40">
              <h2 className="font-display text-3xl font-extrabold text-forest-900 mb-2">{cat.title}</h2>
              <p className="text-ink/70 mb-6 max-w-2xl">{cat.intro}</p>
              <div className="grid md:grid-cols-2 gap-5">
                {cat.services.map((s) => (
                  <article key={s.name} className="rounded-3xl border border-forest-900/10 p-6 flex flex-col">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-display text-lg font-bold text-forest-900 leading-snug">{s.name}</h3>
                      <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${costStyle[s.cost]}`}>{s.cost}</span>
                    </div>
                    <p className="text-[15px] text-ink/80 mb-3">{s.forWhat}</p>
                    <dl className="text-sm text-ink/65 space-y-1 mb-4">
                      <div><dt className="inline font-semibold text-ink/80">Where: </dt><dd className="inline">{s.where}</dd></div>
                      {s.hours && <div><dt className="inline font-semibold text-ink/80">Hours: </dt><dd className="inline">{s.hours}</dd></div>}
                      {s.email && (
                        <div><dt className="inline font-semibold text-ink/80">Email: </dt><dd className="inline"><a className="underline" href={`mailto:${s.email}`}>{s.email}</a></dd></div>
                      )}
                      {s.note && <div className="text-ink/60">{s.note}</div>}
                    </dl>
                    <div className="mt-auto flex flex-wrap gap-2">
                      {s.phones.map((p) => (
                        <a key={p} href={telHref(p)} className="rounded-full bg-forest-700 hover:bg-forest-900 text-white text-sm font-semibold px-4 py-2">
                          Call {p}
                        </a>
                      ))}
                      {s.sms && (
                        <a href={`sms:+265${s.sms.replace(/\D/g, "").replace(/^0/, "")}`} className="rounded-full border border-forest-700 text-forest-700 text-sm font-semibold px-4 py-2">
                          SMS {s.sms}
                        </a>
                      )}
                      {s.whatsapp && (
                        <a
                          href={`https://wa.me/265${s.whatsapp.replace(/\D/g, "").replace(/^0/, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-forest-700 text-forest-700 text-sm font-semibold px-4 py-2"
                        >
                          WhatsApp
                        </a>
                      )}
                      {s.web && (
                        <a href={s.web} target="_blank" rel="noopener noreferrer" className="rounded-full border border-forest-900/20 text-sm font-semibold px-4 py-2">
                          Website
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-[2rem] bg-mint-50 p-8 grid md:grid-cols-[auto_1fr] gap-8 items-center">
            <Image src="/images/family.jpg" alt="A family sitting together on a bench" width={857} height={555} className="rounded-2xl w-full md:w-72 h-auto" />
            <div>
              <h2 className="font-display text-2xl font-extrabold text-forest-900 mb-2">About this list</h2>
              <p className="text-ink/75 leading-relaxed">
                Last checked: {LAST_CHECKED}. Numbers come from each organisation&apos;s published contacts and trusted
                directories. Numbers in Malawi change often. If a number does not work, please tell us at{" "}
                <a className="underline" href="mailto:empowerbrosmw@gmail.com">empowerbrosmw@gmail.com</a>. Empower AI is a peer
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
