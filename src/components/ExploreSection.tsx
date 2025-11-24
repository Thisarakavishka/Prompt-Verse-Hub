import Link from "next/link";
import ExploreGridClient from "./ExploreGridClient";
import { Prompt } from "./PromptCard";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";

// Fetched data directly in this Server Component
export default async function ExploreSection() {
  // 1. Fetch 6 prompts from the Real Database
  const prompts = await prisma.prompt.findMany({
    take: 6,
    orderBy: {
      views: "desc", // Show most popular first (we mapped JSON 'likes' to DB 'views')
    },
    include: {
      user: true, // We need to grab the Creator's name
    },
  });

  // 2. Transform the DB data to match your UI components
  // (Your UI expects 'creator' string, but DB has a User object)
  const displayPrompts = prompts.map((p) => ({
    id: p.id,
    title: p.title,
    prompt: p.prompt, // DB column is 'prompt' (Text)
    imageUrl: p.imageUrl,
    likes: p.views, // We stored the old likes count in 'views'
    creator: p.user?.name || "Anonymous", // Get name from relation
    model: p.model || "Unknown",
    tags: p.tags,
  }));

  return (
    <section className="w-full max-w-6xl mx-auto px-4 pt-2 pb-16 md:pt-4 md:pb-24">
      {/* --- HEADER --- */}
      <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            Trending Prompts
          </h2>
          <p className="mt-2 text-neutral-500 text-lg max-w-xl">
            Discover the styles everyone is talking about. Copy, paste, and
            create.
          </p>
        </div>

        {/* Desktop Button */}
        <Link
          href="/explore"
          className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-neutral-900 rounded-full hover:bg-neutral-800 hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          View full gallery <ArrowRight size={16} />
        </Link>
      </div>

      {/* --- GRID COMPONENT --- */}
      {/* Now passing REAL data! */}
      <ExploreGridClient prompts={displayPrompts} />

      {/* --- MOBILE FOOTER LINK --- */}
      <div className="md:hidden text-center mt-8">
        <Link
          href="/explore"
          className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-white bg-neutral-900 rounded-full hover:bg-neutral-800 transition-colors"
        >
          View Full Gallery
        </Link>
      </div>
    </section>
  );
}
