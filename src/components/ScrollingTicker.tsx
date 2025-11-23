"use client";

import { motion } from "framer-motion";

const keywords = [
  "Photorealistic",
  "Cyberpunk",
  "Fantasy",
  "8K Resolution",
  "Cinematic Lighting",
  "Vaporwave",
  "Anime Style",
  "Matte Painting",
  "Low Poly",
  "Surrealism",
  "Octane Render",
  "Unreal Engine 5",
  "Isometric",
  "Double Exposure",
  "Studio Ghibli",
];

const tickerVariants = {
  animate: {
    x: ["0%", "-50%"],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop" as const,
        duration: 40,
        ease: "linear" as const,
      },
    },
  },
};

export default function ScrollingTicker() {
  const duplicatedKeywords = [...keywords, ...keywords];

  return (
    // 1. STRUCTURAL FIX: Matches the Hero/Explore layout exactly
    <section className="w-full max-w-6xl mx-auto px-4 my-12 md:my-16">
      {/* 2. VISUAL CONTAINER: Handles the borders and overflow */}
      {/* Added 'rounded-full' or 'rounded-2xl' to match your card style if desired, currently keeping it clean */}
      <div className="relative w-full overflow-hidden bg-white py-4">
        {/* Gradient Left */}
        <div className="absolute top-0 left-0 z-10 w-24 h-full bg-gradient-to-r from-white to-transparent pointer-events-none" />

        {/* Gradient Right */}
        <div className="absolute top-0 right-0 z-10 w-24 h-full bg-gradient-to-l from-white to-transparent pointer-events-none" />

        {/* The Track */}
        <motion.div
          className="flex gap-4 w-max pl-4" // Added pl-4 to start slightly offset
          variants={tickerVariants}
          animate="animate"
          whileHover={{ animationPlayState: "paused" }}
        >
          {duplicatedKeywords.map((keyword, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-4 py-2 rounded-full bg-neutral-50 border border-neutral-200 text-neutral-600 text-sm font-medium hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 transition-colors cursor-default"
            >
              {keyword}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
