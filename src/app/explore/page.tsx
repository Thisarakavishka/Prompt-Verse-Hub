import { Metadata } from "next";
import PromptGrid from "@/components/PromptGrid";
import promptsData from "@/data/prompts.json";
import { Prompt } from "@/components/PromptCard";

export const metadata: Metadata = {
  title: "Explore Prompts",
  description:
    "Discover thousands of community-generated prompts on PromptVerse.",
};

export default async function ExplorePage() {
  const prompts: Prompt[] = promptsData;

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        Explore the PromptVerse
      </h1>
      <p className="mt-4 text-lg text-neutral-600 text-center max-w-2xl mx-auto">
        Discover thousands of community-generated prompts. Find your inspiration
        and start creating.
      </p>

      <PromptGrid prompts={prompts} />
    </div>
  );
}
