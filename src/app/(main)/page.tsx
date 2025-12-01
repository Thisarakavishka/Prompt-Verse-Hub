import ExploreSection from "@/components/ExploreSection";
import FeaturedCollections from "@/components/FeaturedCollections";
import HeroSection from "@/components/HeroSection";
import ScrollingTicker from "@/components/ScrollingTicker";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "The homepage for PromptVerse, your new source for AI prompt inspiration. See trending styles, keywords, and more.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <ScrollingTicker />
      <ExploreSection/>
      <FeaturedCollections/>
    </>
  );
}
