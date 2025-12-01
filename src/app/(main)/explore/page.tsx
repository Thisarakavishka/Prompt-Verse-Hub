// app/explore/page.tsx
import { Metadata } from "next";
import PromptGrid from "@/components/PromptGrid";
import { prisma } from "@/lib/prisma"; // <--- Import your DB client

export const metadata: Metadata = {
  title: "Explore Prompts",
  description:
    "Discover thousands of community-generated prompts on PromptVerse.",
};

// This is a Server Component -> Fetches directly from DB
export default async function ExplorePage() {
  
  // 1. Fetch ALL prompts from the database
  const dbPrompts = await prisma.prompt.findMany({
    orderBy: {
      createdAt: 'desc', // Newest first
    },
    include: {
      user: true, // Join with User table to get creator name
    }
  });

  // 2. Transform DB data to match your UI format
  const prompts = dbPrompts.map((p) => ({
    id: p.id,
    title: p.title,
    prompt: p.prompt,
    imageUrl: p.imageUrl,
    likes: p.views, 
    creator: p.user?.name || "Anonymous", 
    model: p.model || "Unknown",
    tags: p.tags,
  }));

  return (
    <div className="w-full max-w-6xl mx-auto p-4 pt-8 md:pt-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        Explore the PromptVerse
      </h1>
      <p className="mt-4 text-lg text-neutral-600 text-center max-w-2xl mx-auto">
        Discover thousands of community-generated prompts. Find your inspiration
        and start creating.
      </p>

      {/* 3. Pass real data to the grid */}
      <PromptGrid prompts={prompts} />
    </div>
  );
}