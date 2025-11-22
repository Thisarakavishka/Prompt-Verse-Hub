import Link from "next/link";
import promptsData from "@/data/prompts.json";
import ExploreGridClient from "./ExploreGridClient";
import { Prompt } from "./PromptCard";
import { Sparkles } from "lucide-react";

export default function ExploreSection() {
  const displayPrompts = (promptsData as Prompt[]).slice(0, 6);

  return (
    // CHANGED HERE: 
    // Removed 'py-10 md:py-16' 
    // Added 'pt-2 pb-16 md:pt-4 md:pb-24' 
    // This pulls the section up close to the ticker.
    <section className="w-full max-w-6xl mx-auto px-4 pt-2 pb-16 md:pt-4 md:pb-24">
      {/* --- NEW HEADER LAYOUT --- */}
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight">
          Trending Prompts
        </h2>

        <p className="mt-4 text-neutral-500 text-lg max-w-2xl">
          Discover the styles everyone is talking about. Copy, paste, and
          create.
        </p>
      </div>

      {/* --- GRID COMPONENT --- */}
      <ExploreGridClient prompts={displayPrompts} />

      {/* --- FOOTER LINK --- */}
      <div className="text-center mt-12">
        <Link
          href="/explore"
          className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-white transition-all duration-200 bg-neutral-900 rounded-full hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5"
        >
          View Full Gallery
        </Link>
      </div>
    </section>
  );
}