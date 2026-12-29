// app/dashboard/page.tsx
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";
import AiChat from "@/components/AiChat";
import EventsSection from "@/components/EventsSection";

// Events data
const EVENTS = [
  {
    day: "1",
    month: "May",
    title: "Peer Support Circle",
    detail: "Mitundu Secondary School",
  },
  {
    day: "14",
    month: "May",
    title: "Sports for Mental Health",
    detail: "Bunda Primary Ground",
  },
  {
    day: "19",
    month: "May",
    title: "Mental Health Awareness Month Recap",
    detail: "LUANAR, Bunda Campus",
  },
  {
    day: "31",
    month: "May",
    title: "Opening Applications for Peer Counsellor Training",
    detail: "Be on the lookout!",
  },
];

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userStories = await prisma.story.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  // Get all stories from all users for the feed (approved only)
  const allStories = await prisma.story.findMany({
    where: { status: "APPROVED" },
    orderBy: { createdAt: "desc" },
    take: 4,
  });

  const displayName = session.user.name || session.user.email?.split("@")[0] || "Bro";

  return (
    <main className="site min-h-screen overflow-x-clip bg-paper text-ink">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-line bg-paper/90 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-14 sm:h-15 max-w-6xl items-center justify-between gap-4">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5 rounded" aria-label="EmpowerBros home">
            <Image src="/brand/logo-mark.png" alt="" width={40} height={48} priority className="h-9 w-auto" />
            <span className="text-lg font-semibold tracking-tight text-ink">EmpowerBros</span>
          </Link>
          <div className="flex items-center gap-5">
            <span className="hidden text-sm text-muted-ink sm:block">
              Signed in as <span className="font-medium text-ink">{displayName}</span>
            </span>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-8 sm:pt-12 pb-[max(3rem,env(safe-area-inset-bottom))]">
        {/* Welcome */}
        <section className="mb-10 sm:mb-12">
          <p className="eyebrow">Your space</p>
          <h1 className="text-[clamp(1.6rem,1.25rem+1.6vw,1.875rem)] leading-tight tracking-tight [overflow-wrap:anywhere]">Welcome back, {displayName}</h1>
          <p className="mt-2 text-base font-light text-muted-ink">A safe space for peer support and looking after your mind.</p>
        </section>

        {/* Empower AI */}
        <section className="mb-14" aria-labelledby="dash-ai">
          <h2 id="dash-ai" className="mb-3 text-lg">Empower AI</h2>
          <AiChat />
        </section>

        {/* Your Stories */}
        <section className="mb-14" aria-labelledby="dash-stories">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
            <div>
              <h2 id="dash-stories" className="text-lg">Your stories</h2>
              <p className="mt-0.5 text-sm text-muted-ink">
                {userStories.length === 0
                  ? "Your journey starts with one story."
                  : `${userStories.length} stor${userStories.length === 1 ? "y" : "ies"} shared`}
              </p>
            </div>
            <Link href="/new-story" className="go min-h-11 text-[15px] sm:text-sm">
              Write a story
            </Link>
          </div>

          {userStories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-white p-6 sm:p-8 text-center">
              <h3 className="mb-1 text-base">Share your first story</h3>
              <p className="text-sm font-light text-muted-ink">
                Your story matters. Sharing it helps others realise they are not alone.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {userStories.map((story) => (
                <li
                  key={story.id}
                  className="rounded-xl border border-line bg-white p-5 transition-colors hover:border-muted-ink/40"
                >
                  <h3 className="mb-1 text-base [overflow-wrap:anywhere]">{story.title}</h3>
                  <p className="mb-3 line-clamp-2 text-[15px] sm:text-sm font-light text-muted-ink [overflow-wrap:anywhere]">
                    {story.excerpt || story.content}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-muted-ink">
                      {new Date(story.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span className="rounded-md border border-line px-2 py-0.5 text-xs font-medium tracking-wide text-muted-ink">
                      {story.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <EventsSection events={EVENTS} className="mb-16" />

        {/* Community Stories */}
        <section aria-labelledby="dash-community">
          <h2 id="dash-community" className="mb-4 border-b border-line pb-3 text-lg">Community stories</h2>
          {allStories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-white p-6 sm:p-10 text-center">
              <p className="font-light text-muted-ink">No stories shared yet. Be the first to share.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {allStories.map((story) => (
                <li key={story.id} className="rounded-xl border border-line bg-white p-5 sm:p-6 transition-colors hover:border-muted-ink/40">
                  {story.tag && (
                    <span className="text-xs font-medium uppercase tracking-wider text-forest-700">
                      {story.tag}
                    </span>
                  )}
                  <h3 className="mb-2 mt-2 line-clamp-2 text-lg [overflow-wrap:anywhere]">{story.title}</h3>
                  <p className="mb-4 line-clamp-3 text-[15px] sm:text-sm font-light leading-relaxed text-muted-ink [overflow-wrap:anywhere]">
                    {story.excerpt || story.content}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{story.author}</p>
                      <p className="text-xs text-muted-ink">{story.location}</p>
                    </div>
                    <span className="text-xs text-muted-ink">
                      {new Date(story.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
