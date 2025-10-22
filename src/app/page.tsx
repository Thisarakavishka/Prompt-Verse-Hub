import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ScrollingTicker from "@/components/ScrollingTicker";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Navbar />
      <HeroSection />
      <ScrollingTicker />
      <footer className="w-full max-w-6xl mx-auto p-8 text-center text-neutral-500 text-sm">
        © {new Date().getFullYear()} PromptVerse. All rights reserved.
      </footer>
    </main>
  );
}
