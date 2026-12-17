// app/page.tsx
// Public homepage. Browsing is open to everyone; Empower AI needs a free account.
import Image from "next/image";
import Link from "next/link";
import EventsSection from "@/components/EventsSection";
import { CrisisStrip, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

const EVENTS = [
  { id: "peer-support-mitundu", day: "1", month: "May", title: "Peer Support Circle", detail: "Mitundu Secondary School" },
  { id: "sports-mental-health", day: "14", month: "May", title: "Sports for Mental Health", detail: "Bunda Primary Ground" },
  { id: "awareness-month-recap", day: "19", month: "May", title: "Mental Health Awareness Month Recap", detail: "LUANAR, Bunda Campus" },
  { id: "counsellor-applications", day: "31", month: "May", title: "Opening Applications for Peer Counsellor Training", detail: "Be on the lookout!" },
];

const TEAM = [
  {
    photo: "/team/christopher.png",
    name: "Christopher Chisi",
    role: "Founder and Director",
    bio: "Graduate student in applied data science and USAID Youth Well-Being Prize finalist, building EmpowerBros to close the mental health gap for Malawian youth.",
    link: "https://kwawachi.github.io/",
  },
  {
    photo: "/team/george.png",
    name: "George Sichinga",
    role: "Co-Founder",
    bio: "MSc Applied Data Science candidate at LUANAR and agricultural economist, bringing data-driven thinking to community mental health.",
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

const STEPS = [
  { title: "Talk to someone you trust", body: "A friend, a parent, a teacher or a peer supporter. Saying it out loud is the first step." },
  { title: "Don't isolate yourself", body: "Stay connected with people who are good for you, even when you don't feel like it." },
  { title: "Rest and recover", body: "Sleep, food, movement and time off are part of getting better, not a luxury." },
  { title: "Ask for help early", body: "Reaching out to a mental health professional is a sign of strength." },
];

const PROGRAMMES = [
  {
    title: "Peer support circles",
    body: "Weekly groups of 8 to 10 young people in Lilongwe schools, led by trained peer facilitators. No adult hierarchy, built on trust.",
  },
  {
    title: "Activities that open up conversation",
    body: "Sports days, arts and group sessions where talking about how you feel comes naturally.",
  },
  {
    title: "Breaking the stigma",
    body: "Workshops in schools and communities that make it normal to talk about mental health, especially for boys and young men.",
  },
  {
    title: "Referral to real care",
    body: "When someone needs more than peer support, we connect them to counsellors, clinics and helplines across Malawi.",
  },
];

const STATS = [
  { figure: "80+", label: "young people reached in our 2023 to 2024 Lilongwe pilot" },
  { figure: "Top 50", label: "USAID Youth Well-Being Prize, from 4,300 applications worldwide" },
  { figure: "<10", label: "psychiatrists for a country of over 20 million people" },
  { figure: "<1%", label: "of young people in Malawi access mental health services" },
];

const MERCH = [
  { src: "/merch/tee-black.jpg", name: "Signature tee, black", note: "Orange speech-bubble logo" },
  { src: "/merch/tee-white.jpg", name: "Signature tee, white", note: "Orange speech-bubble logo" },
  { src: "/merch/polo-black.jpg", name: "Golf shirt, black", note: "Embroidered chest logo" },
  { src: "/merch/polo-white.jpg", name: "Golf shirt, white", note: "Embroidered chest logo" },
];

export default function HomePage() {
  return (
    <div className="site min-h-screen">
      <CrisisStrip />
      <SiteHeader />

      <main id="main">
        {/* HERO */}
        <section className="relative bg-forest-700 text-white overflow-hidden">
          <div className="max-w-6xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-[1.05fr_1fr] gap-12 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-mint-200 mb-6">
                Peer-led mental health support for youth in Malawi
              </p>
              <h1 className="font-display text-5xl md:text-6xl font-extrabold leading-[1.02] mb-6">
                Your mind matters.
                <br />
                Your feelings are real.
              </h1>
              <p className="text-lg text-mint-50/85 max-w-lg mb-9 leading-relaxed">
                Mental health is not a weakness, a curse or something to hide. EmpowerBros creates safe spaces where young
                people in Lilongwe talk, support each other and get the help they need.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/register" className="px-7 py-3.5 rounded-full bg-ember-500 hover:bg-ember-600 text-white font-semibold">
                  Join EmpowerBros
                </Link>
                <Link href="/get-help" className="px-7 py-3.5 rounded-full bg-white text-forest-900 font-semibold hover:bg-mint-50">
                  Get help now
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[2rem] overflow-hidden shadow-2xl shadow-black/30 aspect-[4/3]">
                <Image
                  src="/images/hero-group.jpg"
                  alt="Four smiling young friends with their arms around each other"
                  width={1252}
                  height={894}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-6 rounded-full bg-mint-400 text-forest-950 font-display font-extrabold px-6 py-3 text-lg shadow-lg">
                Talk. Support. Grow.
              </div>
              <Image
                src="/brand/logo-mark.png"
                alt=""
                width={120}
                height={144}
                className="absolute -top-8 -right-3 w-24 h-auto rotate-6 drop-shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* STATS */}
        <section aria-label="EmpowerBros in numbers" className="border-b border-forest-900/10">
          <div className="max-w-6xl mx-auto px-5 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.figure}>
                <div className="font-display text-4xl md:text-5xl font-extrabold text-forest-700">{s.figure}</div>
                <p className="text-sm text-ink/70 mt-2 leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT / WHAT IS MENTAL HEALTH */}
        <section id="about" className="scroll-mt-24">
          <div className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <Image
                src="/images/carrying-weight.jpg"
                alt="A young man sitting hunched on a chair, carrying a heavy rock on his back"
                width={706}
                height={837}
                className="rounded-[2rem] w-full max-w-md mx-auto h-auto bg-mint-50"
              />
            </div>
            <div>
              <h2 className="font-display text-4xl font-extrabold text-forest-900 mb-5">What is mental health?</h2>
              <p className="text-lg leading-relaxed text-ink/80 mb-6">
                Mental health is your emotional, psychological and social wellbeing. It shapes how you think, feel and act,
                how you handle stress, relate to others and make decisions. Anyone can struggle, whatever their age, gender or
                background.
              </p>
              <div className="rounded-3xl bg-forest-900 text-white p-7">
                <h3 className="font-display text-xl font-bold mb-4 text-mint-200">You may need support if you notice</h3>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
                  {SIGNS.map((s) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-mint-400 shrink-0" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRAMMES */}
        <section id="programmes" className="scroll-mt-24 bg-mint-50">
          <div className="max-w-6xl mx-auto px-5 py-20">
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-end mb-12">
              <h2 className="font-display text-4xl font-extrabold text-forest-900">
                What we do. Built by young Malawians, for young Malawians.
              </h2>
              <p className="text-lg text-ink/75 leading-relaxed">
                Young people trust other young people. Our model puts trained peers at the centre and connects them with
                professional care when it is needed.
              </p>
            </div>
            <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-stretch">
              <div className="rounded-[2rem] overflow-hidden bg-white">
                <Image
                  src="/images/peer-talk.jpg"
                  alt="Two young men sitting on the floor, talking openly"
                  width={857}
                  height={571}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                {PROGRAMMES.map((p) => (
                  <article key={p.title} className="rounded-3xl bg-white p-6 border border-forest-900/10">
                    <h3 className="font-display text-xl font-bold text-forest-900 mb-2">{p.title}</h3>
                    <p className="text-[15px] text-ink/75 leading-relaxed">{p.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WHAT YOU CAN DO */}
        <section className="max-w-6xl mx-auto px-5 py-20">
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl font-extrabold text-forest-900 mb-8">What you can do today</h2>
              <ol className="space-y-6">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-5">
                    <span className="font-display text-3xl font-extrabold text-ember-500 w-8 shrink-0">{i + 1}</span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-forest-900">{s.title}</h3>
                      <p className="text-ink/75 leading-relaxed">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="rounded-[2rem] bg-forest-700 text-white p-10">
              <blockquote className="font-display text-3xl font-bold leading-snug">
                “Talking about your feelings is not weakness. Asking for help is a step toward healing.”
              </blockquote>
              <figcaption className="mt-6 text-mint-200 text-sm">From the EmpowerBros brochure</figcaption>
            </figure>
          </div>
        </section>

        {/* EMPOWER AI */}
        <section id="empower-ai" className="scroll-mt-24 bg-forest-900 text-white">
          <div className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-mint-400 font-semibold mb-3">Empower AI</p>
              <h2 className="font-display text-4xl font-extrabold mb-5">Someone to talk to, any time of day</h2>
              <p className="text-lg text-mint-50/85 leading-relaxed mb-6">
                Empower AI is our peer support chatbot. It listens without judgement, shares simple coping skills and points
                you to real people when you need them. It is free, but you need an EmpowerBros account to use it.
              </p>
              <ul className="space-y-3 text-[15px] text-mint-50/85 mb-8">
                <li className="flex gap-3"><span className="text-mint-400" aria-hidden>✓</span>Write in English, Chichewa or a mix of both</li>
                <li className="flex gap-3"><span className="text-mint-400" aria-hidden>✓</span>Built on World Health Organization self-help guidance</li>
                <li className="flex gap-3"><span className="text-mint-400" aria-hidden>✓</span>Connects you straight to Malawian helplines if you are in danger</li>
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link href="/register" className="px-7 py-3.5 rounded-full bg-ember-500 hover:bg-ember-600 font-semibold">
                  Create a free account
                </Link>
                <Link href="/login" className="px-7 py-3.5 rounded-full border border-white/30 hover:bg-white/10 font-semibold">
                  I already have one
                </Link>
              </div>
            </div>
            <div className="rounded-[2rem] bg-white text-ink p-6 shadow-2xl shadow-black/30">
              <div className="flex items-center gap-3 pb-4 border-b border-forest-900/10">
                <Image src="/brand/logo-mark.png" alt="" width={36} height={43} className="h-9 w-auto" />
                <div>
                  <p className="font-semibold leading-none">Empower AI</p>
                  <p className="text-xs text-forest-500 mt-1">Peer support · not a counsellor</p>
                </div>
              </div>
              <div className="py-5 space-y-3 text-[15px]">
                <p className="bg-mint-50 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                  Hi, I am here to listen. What is on your mind today?
                </p>
                <p className="bg-forest-700 text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] ml-auto">
                  Exams are next week and I can&apos;t sleep. I keep thinking I will fail.
                </p>
                <p className="bg-mint-50 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                  That sounds exhausting, and a lot of students feel this way. Can we try a two-minute breathing exercise
                  together, then make a small plan for tomorrow?
                </p>
              </div>
              <Link
                href="/register"
                className="flex items-center justify-between gap-3 rounded-2xl border border-forest-900/15 px-4 py-3 text-sm text-ink/70 hover:border-forest-700"
              >
                Sign up free to start chatting
                <span className="text-forest-700 font-semibold">Join</span>
              </Link>
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <section id="events" className="scroll-mt-24 bg-forest-950 text-white">
          <div className="max-w-6xl mx-auto px-5 py-20">
            <h2 className="font-display text-4xl font-extrabold mb-3">Join us in person</h2>
            <p className="text-mint-50/75 mb-2 max-w-xl">
              Peer circles, sports days and awareness events in and around Lilongwe. New dates are posted on Instagram.
            </p>
            <EventsSection events={EVENTS} requireAuth />
          </div>
        </section>

        {/* RESOURCES */}
        <section id="resources" className="scroll-mt-24 max-w-6xl mx-auto px-5 py-20">
          <h2 className="font-display text-4xl font-extrabold text-forest-900 mb-3">Brochure and banner</h2>
          <p className="text-lg text-ink/75 mb-10 max-w-2xl">
            Download our materials to share in your school, church or community group.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <a
              href="/downloads/EmpowerBros-Brochure.pdf"
              download
              className="group rounded-[2rem] border border-forest-900/10 overflow-hidden hover:shadow-xl transition-shadow bg-white"
            >
              <Image src="/images/brochure-cover.jpg" alt="Cover of the EmpowerBros brochure" width={900} height={636} className="w-full h-auto" />
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-forest-900">EmpowerBros brochure</h3>
                  <p className="text-sm text-ink/60">2-page PDF · 0.5 MB · What mental health is, warning signs, how to get help</p>
                </div>
                <span className="shrink-0 rounded-full bg-forest-700 group-hover:bg-forest-900 text-white text-sm font-semibold px-4 py-2">Download</span>
              </div>
            </a>
            <a
              href="/downloads/EmpowerBros-Roll-Up-Banner.pdf"
              download
              className="group rounded-[2rem] border border-forest-900/10 overflow-hidden hover:shadow-xl transition-shadow bg-mint-50 grid grid-cols-[auto_1fr]"
            >
              <Image src="/images/roll-up-banner.jpg" alt="EmpowerBros roll-up banner" width={700} height={1647} className="h-[26rem] w-auto" />
              <div className="p-8 flex flex-col justify-center gap-4">
                <p className="font-display text-2xl font-extrabold text-forest-900 leading-tight">Better mental health starts with community.</p>
                <div>
                  <h3 className="font-display text-xl font-bold text-forest-900">Roll-up banner</h3>
                  <p className="text-sm text-ink/60">Print-ready PDF · 1.7 MB · For events and school visits</p>
                </div>
                <span className="self-start rounded-full bg-forest-700 group-hover:bg-forest-900 text-white text-sm font-semibold px-4 py-2">Download</span>
              </div>
            </a>
          </div>
        </section>

        {/* MERCH */}
        <section id="shop" className="scroll-mt-24 bg-mint-50">
          <div className="max-w-6xl mx-auto px-5 py-20">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
              <div>
                <h2 className="font-display text-4xl font-extrabold text-forest-900 mb-3">Wear the conversation</h2>
                <p className="text-lg text-ink/75 max-w-xl">
                  Our tees and golf shirts start conversations about mental health wherever you go.
                </p>
              </div>
              <a
                href="mailto:empowerbrosmw@gmail.com?subject=EmpowerBros%20merchandise%20order"
                className="rounded-full bg-ember-500 hover:bg-ember-600 text-white font-semibold px-6 py-3"
              >
                Order by email
              </a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {MERCH.map((m) => (
                <figure key={m.src} className="rounded-3xl bg-white overflow-hidden border border-forest-900/10">
                  <Image src={m.src} alt={m.name} width={900} height={900} className="w-full h-auto" />
                  <figcaption className="p-4">
                    <p className="font-semibold text-forest-900">{m.name}</p>
                    <p className="text-sm text-ink/60">{m.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="team" className="scroll-mt-24 max-w-6xl mx-auto px-5 py-20">
          <h2 className="font-display text-4xl font-extrabold text-forest-900 mb-3">The people behind EmpowerBros</h2>
          <p className="text-lg text-ink/75 mb-10 max-w-2xl">
            Young Malawians building the mental health support they wished they had growing up.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((m) => (
              <article key={m.name} className="rounded-3xl border border-forest-900/10 p-7">
                <Image src={m.photo} alt={m.name} width={96} height={96} className="w-24 h-24 rounded-full object-cover object-top mb-5" />
                <h3 className="font-display text-xl font-bold text-forest-900">{m.name}</h3>
                <p className="text-sm font-semibold text-ember-600 mb-3">{m.role}</p>
                <p className="text-[15px] text-ink/75 leading-relaxed mb-4">{m.bio}</p>
                <a href={m.link} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-forest-700 underline underline-offset-4">
                  {m.link.includes("linkedin") ? "LinkedIn profile" : "View profile"}
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-6xl mx-auto px-5 pb-20">
          <div className="rounded-[2rem] bg-ember-500 text-white px-8 py-12 md:px-14 grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-2">You don&apos;t have to carry it alone.</h2>
              <p className="text-white/90 text-lg">Join a peer circle, share your story or talk to Empower AI.</p>
            </div>
            <Link href="/register" className="rounded-full bg-white text-forest-900 font-semibold px-8 py-4 hover:bg-mint-50 text-center">
              Join free
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
