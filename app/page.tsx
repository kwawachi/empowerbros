// app/page.tsx
// Public homepage. Browsing is open to everyone; Empower AI needs a free account.
// Server component: only the news panel, team slider, reveal wrapper and events are client components.
import Image from "next/image";
import Link from "next/link";
import EventsSection from "@/components/EventsSection";
import { CrisisStrip, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import NewsPanel from "@/components/home/NewsPanel";
import TeamSlider, { type TeamMember } from "@/components/home/TeamSlider";
import Reveal from "@/components/home/Reveal";
import { NEWS } from "@/lib/news";
import { STATS } from "@/lib/stats";

const EVENTS = [
  { id: "peer-support-mitundu", day: "1", month: "May", title: "Peer Support Circle", detail: "Mitundu Secondary School" },
  { id: "sports-mental-health", day: "14", month: "May", title: "Sports for Mental Health", detail: "Bunda Primary Ground" },
  { id: "awareness-month-recap", day: "19", month: "May", title: "Mental Health Awareness Month Recap", detail: "LUANAR, Bunda Campus" },
  { id: "counsellor-applications", day: "31", month: "May", title: "Opening Applications for Peer Counsellor Training", detail: "Be on the lookout!" },
];

const TEAM: TeamMember[] = [
  {
    photo: "/team/christopher.webp",
    name: "Christopher Chisi",
    role: "Founder and Director",
    bio: "Graduate student in applied data science and USAID Youth Well-Being Prize finalist, building EmpowerBros to close the mental health gap for Malawian youth.",
    link: "https://kwawachi.github.io/",
  },
  {
    photo: "/team/george.png",
    name: "George Sichinga",
    role: "Co-Founder",
    bio: "MSc Applied Data Science student at LUANAR and agricultural economist. Co-built Empower AI and organises events.",
    link: "https://georgesichinga.github.io/",
  },
  {
    photo: "/team/lauryn.jpg",
    name: "Lauryn Mposi",
    role: "Planning and Events Officer",
    bio: "Development economist who designs and coordinates EmpowerBros events and programmes.",
    link: "https://www.linkedin.com/in/lauryn-mposi-a751511a2/",
  },
];

const SIGNS = [
  "Persistent sadness or hopelessness",
  "Excessive worry or fear",
  "Feeling overwhelmed for a long time",
  "Withdrawing from friends and family",
  "Big changes in sleep or appetite",
  "Losing interest in things you enjoy",
];

const PROGRAMMES = [
  { title: "Peer support circles", body: "Weekly groups of 8 to 10 young people in Lilongwe schools, led by trained peer facilitators." },
  { title: "Activities that open up conversation", body: "Sports days, arts and group sessions where talking about feelings comes naturally." },
  { title: "Breaking the stigma", body: "Workshops in schools and communities, especially for boys and young men." },
  { title: "Referral to real care", body: "When peer support is not enough, we connect people to counsellors, clinics and helplines." },
];

const STEPS = [
  { title: "Talk to someone you trust", body: "A friend, a parent, a teacher or a peer supporter." },
  { title: "Don't isolate yourself", body: "Stay close to people who are good for you, even when you don't feel like it." },
  { title: "Rest and recover", body: "Sleep, food, movement and time off are part of getting better." },
  { title: "Ask for help early", body: "Reaching out to a professional is a sign of strength." },
];

const AI_TICKS = [
  "Write in English, Chichewa or a mix of both",
  "Built on World Health Organization self-help guidance",
  "Connects you straight to Malawian helplines if you are in danger",
];

const FILES = [
  { href: "/downloads/EmpowerBros-Brochure.pdf", thumb: "/images/brochure-cover.jpg", name: "EmpowerBros brochure", meta: "2-page PDF · 0.5 MB" },
  { href: "/downloads/EmpowerBros-Roll-Up-Banner.pdf", thumb: "/images/roll-up-banner.jpg", name: "Roll-up banner", meta: "Print-ready PDF · 1.7 MB" },
];

const MERCH = [
  { src: "/merch/tee-black.jpg", name: "Tee, black", alt: "Signature tee, black", note: "Speech-bubble logo" },
  { src: "/merch/tee-white.jpg", name: "Tee, white", alt: "Signature tee, white", note: "Speech-bubble logo" },
  { src: "/merch/polo-black.jpg", name: "Golf shirt, black", alt: "Golf shirt, black", note: "Embroidered logo" },
  { src: "/merch/polo-white.jpg", name: "Golf shirt, white", alt: "Golf shirt, white", note: "Embroidered logo" },
];

// 1.25rem side padding, widened by safe areas (notch) in landscape when viewport-fit=cover is on.
const WRAP = "max-w-[68rem] mx-auto pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))]";
const SECTION = "py-14 sm:py-[4.5rem] scroll-mt-16";
const TWO = "grid md:grid-cols-2 gap-8 md:gap-12 items-start";
const H2 = "text-[clamp(1.55rem,1.2rem+1.6vw,2.1rem)] leading-[1.15] mb-2.5 text-pretty";
const LEDE = "text-muted-ink max-w-[38rem]";

function Rows({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="mt-6">
      {items.map((r, k) => (
        <li
          key={r.title}
          className="grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-1 py-4 border-t border-line last:border-b"
        >
          <span className="row-span-2 text-[0.85rem] font-medium text-ink pt-0.5 tabular-nums" aria-hidden>
            {String(k + 1).padStart(2, "0")}
          </span>
          <h3 className="text-[1.08rem]">{r.title}</h3>
          <p className="col-start-2 text-muted-ink text-base md:text-[0.95rem]">{r.body}</p>
        </li>
      ))}
    </ol>
  );
}

export default function HomePage() {
  return (
    <div className="site min-h-screen overflow-x-clip text-base sm:text-[17px] leading-[1.6]">
      <CrisisStrip />
      <SiteHeader />

      <main id="main">
        {/* HERO */}
        <section className="pt-10 pb-12 sm:pt-16 sm:pb-14">
          <div className={`${WRAP} grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-12 items-center`}>
            <div className="min-w-0">
              <p className="text-[0.9rem] sm:text-[0.85rem] text-muted-ink mb-4">
                Peer-led mental health support for young people in Lilongwe, Malawi
              </p>
              <h1 className="text-[clamp(1.9rem,1.1rem+4.2vw,3.4rem)] leading-[1.08] text-balance">Your mind matters. Your feelings are real.</h1>
              <p className={`${LEDE} text-[1.05rem] sm:text-[1.1rem] mt-4`}>
                Mental health is not a weakness, a curse or something to hide. We run safe spaces where young people
                talk, support each other and get the help they need.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7">
                <Link href="/register" className="btn !h-11">
                  Join EmpowerBros
                </Link>
                <Link href="/get-help" className="go min-h-11">
                  Get help now
                </Link>
              </div>
            </div>
            <NewsPanel items={NEWS} />
          </div>
        </section>

        {/* STATS */}
        <Reveal className={WRAP}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-7 sm:gap-6 py-8 border-y border-line">
            {STATS.map((s) => (
              <div key={s.figure} className="min-w-0">
                <p className="text-[clamp(1.6rem,1.2rem+1.6vw,2rem)] font-semibold text-ink leading-[1.1]">{s.figure}</p>
                <p className="text-[0.95rem] md:text-[0.88rem] leading-snug text-muted-ink mt-1">{s.label}</p>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-11 md:min-h-0 md:mt-1.5 text-[0.8rem] md:text-[0.78rem] leading-snug text-muted-ink underline decoration-line underline-offset-2 hover:text-ink hover:decoration-ink"
                >
                  {s.source}
                  <span className="sr-only"> (source, opens in a new tab)</span>
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ABOUT */}
        <section id="about" className={SECTION}>
          <Reveal className={`${WRAP} ${TWO}`}>
            <Image
              src="/images/carrying-weight.jpg"
              alt="A young man sitting hunched on a chair, carrying a heavy rock on his back"
              width={706}
              height={837}
              sizes="(max-width: 767px) calc(100vw - 2.5rem), 520px"
              className="w-full h-auto max-h-[22rem] md:max-h-[30rem] object-cover rounded-[14px]"
            />
            <div>
              <p className="eyebrow">About</p>
              <h2 className={H2}>What is mental health?</h2>
              <p className={LEDE}>
                It is your emotional, psychological and social wellbeing. It shapes how you think, feel and act, how you
                handle stress and how you relate to others. Anyone can struggle.
              </p>
              <h3 className="text-[1.08rem] mt-7">You may need support if you notice</h3>
              <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-base md:text-[0.95rem]">
                {SIGNS.map((s) => (
                  <li key={s} className="relative pl-4">
                    <span className="absolute left-0 top-[0.65em] w-1.5 h-1.5 rounded-full bg-forest-700" aria-hidden />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* WHAT WE DO */}
        <section id="programmes" className={`${SECTION} bg-mint-50`}>
          <Reveal className={`${WRAP} ${TWO}`}>
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className={H2}>Built by young Malawians, for young Malawians</h2>
              <p className={LEDE}>
                Young people trust other young people. Trained peers are at the centre, with professional care when it is
                needed.
              </p>
              <Image
                src="/images/peer-talk.jpg"
                alt="Two young men sitting on the floor, talking openly"
                width={857}
                height={571}
                sizes="(max-width: 767px) calc(100vw - 2.5rem), 520px"
                className="w-full h-auto object-cover rounded-[14px] mt-7"
              />
            </div>
            <Rows items={PROGRAMMES} />
          </Reveal>
        </section>

        {/* WHAT YOU CAN DO TODAY */}
        <section className={SECTION}>
          <Reveal className={`${WRAP} ${TWO}`}>
            <div>
              <p className="eyebrow">Start today</p>
              <h2 className={H2}>What you can do today</h2>
              <Rows items={STEPS} />
            </div>
            <figure className="mt-8">
              <blockquote className="pl-[1.1rem] border-l-[3px] border-ink text-[clamp(1.12rem,1rem+0.6vw,1.25rem)] font-medium text-ink leading-[1.45]">
                &ldquo;Talking about your feelings is not weakness. Asking for help is a step toward healing.&rdquo;
              </blockquote>
              <figcaption className="pl-[1.1rem] mt-2 text-[0.85rem] text-muted-ink">From the EmpowerBros brochure</figcaption>
            </figure>
          </Reveal>
        </section>

        {/* EMPOWER AI */}
        <section id="empower-ai" className={`${SECTION} bg-ink text-[#e8e8e8]`}>
          <Reveal className={`${WRAP} ${TWO}`}>
            <div>
              <p className="eyebrow !text-mint-200">Empower AI</p>
              <h2 className={`${H2} !text-white`}>Someone to talk to, any time of day</h2>
              <p className="text-[#cfcfcf] max-w-[38rem]">
                Our peer support chatbot listens without judgement, shares simple coping skills and points you to real
                people when you need them. It is free with an EmpowerBros account.
              </p>
              <ul className="mt-5 text-base md:text-[0.95rem]">
                {AI_TICKS.map((t) => (
                  <li key={t} className="relative py-1 pl-6">
                    <span className="absolute left-0 text-mint-200" aria-hidden>
                      ✓
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-7">
                <Link href="/register" className="go go-light min-h-11">
                  Create a free account
                </Link>
                <Link href="/login" className="go go-light min-h-11">
                  Sign in
                </Link>
              </div>
            </div>
            <div className="min-w-0 bg-white text-ink rounded-[14px] p-4 sm:p-5" role="group" aria-label="Example conversation">
              <div className="flex items-center gap-2.5 pb-3.5 border-b border-line">
                <Image src="/brand/logo-mark.png" alt="" width={23} height={28} className="h-7 w-auto" />
                <div className="leading-tight">
                  <p className="font-medium">Empower AI</p>
                  <p className="text-[0.8rem] text-muted-ink">Peer support · not a counsellor</p>
                </div>
              </div>
              <p className="mt-3 px-3.5 py-2.5 rounded-xl rounded-tl-sm bg-mint-50 max-w-[88%] sm:max-w-[85%] text-[0.95rem] leading-[1.45]">
                Hi, I am here to listen. What is on your mind today?
              </p>
              <p className="mt-3 px-3.5 py-2.5 rounded-xl rounded-tr-sm bg-forest-700 text-white ml-auto max-w-[88%] sm:max-w-[85%] text-[0.95rem] leading-[1.45]">
                Exams are next week and I can&apos;t sleep. I keep thinking I will fail.
              </p>
              <p className="mt-3 px-3.5 py-2.5 rounded-xl rounded-tl-sm bg-mint-50 max-w-[88%] sm:max-w-[85%] text-[0.95rem] leading-[1.45]">
                That sounds exhausting, and a lot of students feel this way. Can we try a two-minute breathing exercise,
                then make a small plan for tomorrow?
              </p>
              <span className="mt-3 inline-flex gap-[3px] px-3 py-2.5 rounded-xl bg-mint-50" aria-hidden>
                <i className="w-1.5 h-1.5 rounded-full bg-muted-ink/60 animate-pulse" />
                <i className="w-1.5 h-1.5 rounded-full bg-muted-ink/60 animate-pulse [animation-delay:.2s]" />
                <i className="w-1.5 h-1.5 rounded-full bg-muted-ink/60 animate-pulse [animation-delay:.4s]" />
              </span>
              <div className="flex justify-between items-center gap-3 mt-4 pt-3.5 border-t border-line text-[0.9rem] text-muted-ink">
                Sign up free to start chatting
                <Link href="/register" className="go min-h-11 shrink-0">
                  Join
                </Link>
              </div>
            </div>
          </Reveal>
        </section>

        {/* EVENTS */}
        <section id="events" className={SECTION}>
          <Reveal className={WRAP}>
            <p className="eyebrow">Events</p>
            <h2 className={H2}>Join us in person</h2>
            <p className={LEDE}>
              Peer circles, sports days and awareness events in and around Lilongwe. New dates go up on Instagram.
            </p>
            <EventsSection events={EVENTS} requireAuth title={null} />
          </Reveal>
        </section>

        {/* BROCHURE, BANNER AND SHOP */}
        <section id="resources" className={`${SECTION} bg-mint-50`}>
          <Reveal className={`${WRAP} ${TWO}`}>
            <div>
              <p className="eyebrow">Share</p>
              <h2 className={H2}>Brochure and banner</h2>
              <p className={LEDE}>Download our materials for your school, church or community group.</p>
              <ul className="mt-6">
                {FILES.map((f) => (
                  <li
                    key={f.href}
                    className="grid grid-cols-[56px_1fr] sm:grid-cols-[72px_1fr_auto] gap-x-4 gap-y-1 items-center py-4 border-t border-line last:border-b"
                  >
                    <Image
                      src={f.thumb}
                      alt=""
                      width={72}
                      height={72}
                      sizes="72px"
                      className="row-span-2 sm:row-span-1 w-14 h-14 sm:w-[72px] sm:h-[72px] object-cover rounded-lg bg-white"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[1.08rem]">{f.name}</h3>
                      <span className="text-[0.9rem] sm:text-[0.85rem] text-muted-ink">{f.meta}</span>
                    </div>
                    <a href={f.href} download className="go col-start-2 sm:col-start-auto min-h-11">
                      Download<span className="sr-only"> {f.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div id="shop" className="scroll-mt-16">
              <p className="eyebrow">Shop</p>
              <h2 className={H2}>Wear the conversation</h2>
              <p className={LEDE}>
                Tees and golf shirts that start conversations about mental health.{" "}
                <a href="mailto:empowerbrosmw@gmail.com?subject=EmpowerBros%20merchandise%20order" className="go relative before:absolute before:-inset-y-3 before:inset-x-0">
                  Order by email
                </a>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
                {MERCH.map((m) => (
                  <figure key={m.src} className="group m-0">
                    <Image
                      src={m.src}
                      alt={m.alt}
                      width={900}
                      height={900}
                      sizes="(max-width: 639px) 45vw, (max-width: 767px) 25vw, 160px"
                      className="w-full h-auto aspect-square object-cover rounded-[10px] bg-white transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <figcaption className="text-[0.95rem] sm:text-[0.88rem] mt-2">
                      {m.name}
                      <span className="block text-muted-ink text-[0.85rem] sm:text-[0.8rem]">{m.note}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* TEAM */}
        <section id="team" className={SECTION}>
          <Reveal className={WRAP}>
            <p className="eyebrow">Team</p>
            <h2 className={H2}>The people behind EmpowerBros</h2>
            <p className={LEDE}>Young Malawians building the support they wished they had growing up.</p>
            <TeamSlider members={TEAM} />
          </Reveal>
        </section>

        {/* CLOSE */}
        <div className="py-12 sm:py-14 border-t border-line">
          <Reveal className={`${WRAP} flex flex-wrap justify-between items-center gap-4`}>
            <div>
              <h2 className={`${H2} !mb-0`}>You don&apos;t have to carry it alone.</h2>
              <p className={LEDE}>Join a peer circle, share your story or talk to Empower AI.</p>
            </div>
            <Link href="/register" className="btn !h-11">
              Join free
            </Link>
          </Reveal>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
