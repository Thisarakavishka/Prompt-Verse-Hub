import Link from "next/link";
import promptsData from "@/data/prompts.json";
import ExploreGridClient from "./ExploreGridClient";
import { Prompt } from "./PromptCard";
import { ArrowRight } from "lucide-react";

export default function ExploreSection() {
  const displayPrompts = (promptsData as Prompt[]).slice(0, 6);

  return (
    <section className="w-full max-w-6xl mx-auto px-4 pt-2 pb-16 md:pt-4 md:pb-24">
      
      {/* --- HEADER --- */}
      <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight">
            Trending Prompts
          </h2>
          <p className="mt-2 text-neutral-500 text-lg max-w-xl">
            Discover the styles everyone is talking about. Copy, paste, and create.
          </p>
        </div>

        {/* CHANGED HERE: Matches the Hero/Footer buttons (Black Pill Style) */}
        <Link 
          href="/explore"
          className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-neutral-900 rounded-full hover:bg-neutral-800 hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          View full gallery <ArrowRight size={16} />
        </Link>
      </div>

      {/* --- GRID COMPONENT --- */}
      <ExploreGridClient prompts={displayPrompts} />

      {/* --- MOBILE FOOTER LINK --- */}
      {/* Visible only on mobile where the top button is hidden */}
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