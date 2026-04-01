// app/dashboard/page.tsx
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import SignOutButton from "@/components/SignOutButton";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const stories = await prisma.story.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  const displayName = session.user.name || session.user.email?.split("@")[0] || "Bro";

  return (
    <main className="min-h-screen bg-[#f7f4ef]">
      {/* Nav */}
      <nav className="bg-white border-b border-emerald-100 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">🌿</span>
            <span className="font-bold text-emerald-800">EmpowerBros</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[#3d5c3d] hidden sm:block">
              Hey, <strong>{displayName}</strong> 👋
            </span>
            <SignOutButton />
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#1a2e1a]">Your Stories</h1>
            <p className="text-[#3d5c3d] text-sm mt-1">
              {stories.length === 0
                ? "Your journey starts with one story."
                : `${stories.length} stor${stories.length === 1 ? "y" : "ies"} shared`}
            </p>
          </div>
          <Link
            href="/new-story"
            className="px-5 py-2.5 bg-emerald-700 text-white text-sm font-semibold rounded-full hover:bg-emerald-800 transition-colors shadow-sm"
          >
            + New Story
          </Link>
        </div>

        {/* Empty state */}
        {stories.length === 0 && (
          <div className="bg-white rounded-2xl border border-emerald-100 p-12 text-center">
            <div className="text-5xl mb-4">✍️</div>
            <h2 className="text-lg font-semibold text-[#1a2e1a] mb-2">
              No stories yet
            </h2>
            <p className="text-[#3d5c3d] text-sm mb-6 max-w-sm mx-auto">
              Sharing your story takes courage — and it helps others know
              they're not alone. You've got this.
            </p>
            <Link
              href="/new-story"
              className="inline-block px-6 py-3 bg-emerald-700 text-white text-sm font-semibold rounded-full hover:bg-emerald-800 transition-colors"
            >
              Share your first story
            </Link>
          </div>
        )}

        {/* Stories grid */}
        {stories.length > 0 && (
          <div className="grid gap-4">
            {stories.map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-2xl border border-emerald-100 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-bold text-[#1a2e1a] text-lg mb-2 truncate">
                      {story.title}
                    </h2>
                    <p className="text-[#3d5c3d] text-sm leading-relaxed line-clamp-3">
                      {story.content}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-emerald-50 flex items-center justify-between">
                  <span className="text-xs text-emerald-400">
                    {new Date(story.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <span className="text-xs bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full font-medium">
                    Your story
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}