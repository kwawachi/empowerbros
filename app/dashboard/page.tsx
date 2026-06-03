// app/dashboard/page.tsx
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SignOutButton from "@/components/SignOutButton";
import AiChat from "@/components/AiChat";
import EventsSection from "@/components/EventsSection";
import siteLogo from "@/app/_private/assets/site-mark-7f3a9c.png";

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
    <main className="min-h-screen bg-gradient-to-b from-[#09070f] to-[#1a1535]">
      {/* NAV */}
      <nav className="bg-[#0f0a1e]/95 border-b border-purple-500/15 px-6 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-2">
          <Link href="/" className="flex items-center gap-3">
            <Image src={siteLogo} alt="EmpowerBros" className="h-28 w-auto object-contain" priority />
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-purple-300 hidden sm:block">
              Hey, <strong>{displayName}</strong> 👋🏽
            </span>
            <SignOutButton />
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <section className="mb-10 flex items-center gap-3">
          <span className="text-3xl leading-none">👋🏽</span>
          <div>
            <h1 className="text-2xl font-black text-white leading-tight">
              Welcome back, {displayName}
            </h1>
            <p className="text-purple-400 text-sm mt-0.5">Your safe space for peer support and mental wellbeing</p>
          </div>
        </section>

        {/* Empower AI */}
        <section className="mb-10">
          <h2 className="text-white font-bold text-base mb-3">Empower AI</h2>
          <AiChat />
        </section>

        {/* Your Stories */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-white font-bold text-base">Your Stories</h2>
              <p className="text-purple-400 text-xs mt-0.5">
                {userStories.length === 0
                  ? "Your journey starts with one story."
                  : `${userStories.length} stor${userStories.length === 1 ? "y" : "ies"} shared`}
              </p>
            </div>
            <Link
              href="/new-story"
              className="px-4 py-2 bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold rounded-full transition-colors"
            >
              + New Story
            </Link>
          </div>

          {userStories.length === 0 ? (
            <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-8 text-center">
              <div className="text-3xl mb-3">✍️</div>
              <h3 className="text-white font-bold mb-1 text-sm">Share your first story</h3>
              <p className="text-purple-400 text-xs">
                Your story matters. Sharing it helps others realise they are not alone.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {userStories.map((story) => (
                <div
                  key={story.id}
                  className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-5 hover:border-purple-400/40 transition-colors"
                >
                  <h3 className="text-white font-bold text-sm mb-1">{story.title}</h3>
                  <p className="text-purple-300 text-xs mb-3 line-clamp-2">
                    {story.excerpt || story.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-purple-500">
                      {new Date(story.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-xs bg-purple-900/50 text-purple-300 px-3 py-1 rounded-full">
                      {story.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <EventsSection events={EVENTS} />

        {/* Stories Feed - All Community Stories */}
        <section>
          <h2 className="text-white font-bold text-base mb-4">Community Stories</h2>
          {allStories.length === 0 ? (
            <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-12 text-center">
              <p className="text-purple-300">No stories shared yet. Be the first to share!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {allStories.map((story) => (
                <div
                  key={story.id}
                  className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-colors"
                >
                  {story.tag && (
                    <span className="text-xs text-purple-400 font-bold tracking-wider uppercase">
                      {story.tag}
                    </span>
                  )}
                  <h3 className="text-white font-bold text-lg mt-3 mb-3 line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-purple-300 text-sm leading-relaxed line-clamp-3 mb-4">
                    {story.excerpt || story.content}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-purple-500/10">
                    <div>
                      <p className="text-white text-sm font-bold">{story.author}</p>
                      <p className="text-purple-400 text-xs">{story.location}</p>
                    </div>
                    <span className="text-xs text-purple-400">
                      {new Date(story.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}