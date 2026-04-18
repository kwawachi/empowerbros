// app/dashboard/page.tsx
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";
import AiChat from "@/components/AiChat";

// Events data
const EVENTS = [
  {
    day: "12",
    month: "May",
    title: "Peer Support Circle — Lilongwe North Secondary",
    detail: "Weekly mental health discussion group · Open to ages 15–24 · Free",
  },
  {
    day: "19",
    month: "May",
    title: "Mental Health Awareness Football Day",
    detail: "Sports + open conversations · Kamuzu Stadium, Lilongwe · Free",
  },
  {
    day: "3",
    month: "Jun",
    title: "Peer Counsellor Training — Cohort 3",
    detail: "5-day training for aspiring peer educators · Applications open now",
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
            <img src="/logo.png" alt="EmpowerBros" className="h-28 w-auto object-contain" />
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-purple-300 hidden sm:block">
              Hey, <strong>{displayName}</strong> 👋
            </span>
            <SignOutButton />
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <section className="mb-16">
          <h1 className="text-4xl font-black text-white mb-2">
            Welcome back, {displayName}
          </h1>
          <p className="text-purple-300 text-lg">
            Your safe space for peer support, stories, and mental wellbeing
          </p>
        </section>

        {/* Two Column Layout: AI Chat + Your Stories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16 items-start">
          {/* AI Chat - spans 1 column */}
          <div className="lg:col-span-1">
            <h2 className="text-white font-bold text-xl mb-4">Talk to Empower AI</h2>
            <AiChat />
          </div>

          {/* Your Stories - spans 2 columns */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white font-bold text-xl">Your Stories</h2>
                <p className="text-purple-400 text-sm mt-1">
                  {userStories.length === 0
                    ? "Your journey starts with one story."
                    : `${userStories.length} stor${userStories.length === 1 ? "y" : "ies"} shared`}
                </p>
              </div>
              <Link
                href="/new-story"
                className="px-5 py-2.5 bg-purple-700 hover:bg-purple-600 text-white text-sm font-bold rounded-full transition-colors"
              >
                + New Story
              </Link>
            </div>

            {userStories.length === 0 ? (
              <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-4">✍️</div>
                <h3 className="text-white font-bold mb-2">Share your first story</h3>
                <p className="text-purple-300 text-sm mb-6">
                  Your story matters. Sharing it helps others realize they're not alone.
                </p>
                <Link
                  href="/new-story"
                  className="inline-block px-6 py-3 bg-purple-700 hover:bg-purple-600 text-white text-sm font-bold rounded-full transition-colors"
                >
                  Start writing
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {userStories.map((story) => (
                  <div
                    key={story.id}
                    className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-colors"
                  >
                    <h3 className="text-white font-bold text-lg mb-2">{story.title}</h3>
                    <p className="text-purple-300 text-sm mb-4 line-clamp-2">
                      {story.excerpt || story.content}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-purple-400">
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
          </div>
        </div>

        {/* Events Section */}
        <section className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-6">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {EVENTS.map((event, i) => (
              <div
                key={i}
                className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-colors group cursor-pointer"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-purple-700 group-hover:bg-purple-600 rounded-xl px-4 py-2 transition-colors">
                    <div className="text-white font-black text-2xl">{event.day}</div>
                    <div className="text-purple-300 text-xs font-bold uppercase tracking-wider">
                      {event.month}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-base mb-1">{event.title}</h3>
                    <p className="text-purple-400 text-sm">{event.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stories Feed - All Community Stories */}
        <section>
          <h2 className="text-white font-bold text-2xl mb-6">Stories from the Community</h2>
          {allStories.length === 0 ? (
            <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl p-12 text-center">
              <p className="text-purple-300">No stories shared yet. Be the first to share!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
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