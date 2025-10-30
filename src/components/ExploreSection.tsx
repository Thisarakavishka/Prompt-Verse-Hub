import Link from "next/link";
import promptsData from "@/data/prompts.json";
import ExploreGridClient from "./ExploreGridClient";
import { Prompt } from "./PromptCard";

export default function ExploreSection() {
  const displayPrompts = (promptsData as Prompt[]).slice(0, 6);

  return (
    <section className="w-full max-w-6xl mx-auto p-4 py-16 md:py-24">
      {" "}
      {/* Added more padding */}
      {/* Title */}
      <h2
        className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center md:text-left" // Responsive text alignment
      >
        Trending Prompts
      </h2>
      {/* 4. Pass the sliced data to the Client Component for animated grid */}
      {/* ExploreGridClient handles the 3-column layout and animations */}
      <ExploreGridClient prompts={displayPrompts} />
      {/* Explore More Link */}
      <div className="text-center mt-12 md:mt-16">
        {" "}
        {/* Increased margin */}
        <Link
          href="/explore"
          className="inline-block bg-neutral-100 border border-neutral-200 text-neutral-800 text-sm font-medium px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors transform hover:scale-105"
        >
          Explore More Prompts
        </Link>
      </div>
    </section>
  );
}
