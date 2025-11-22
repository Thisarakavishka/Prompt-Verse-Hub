"use client";

import { motion } from "framer-motion";

// Added a few more relevant keywords to ensure the loop is long enough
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
    x: ["0%", "-50%"], // Moves from 0 to -50% (halfway) to create seamless loop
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
  // We duplicate the array to create the "seamless" infinite effect
  const duplicatedKeywords = [...keywords, ...keywords];

  return (
    <div className="w-full overflow-hidden bg-white border-y border-neutral-100 py-6">
      {/* Container constrained to max-width but background is full width */}
      <div className="relative max-w-6xl mx-auto px-4">
        {/* Gradient Masks (Fade effect on sides) */}
        <div className="absolute top-0 left-0 z-10 w-24 h-full bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 z-10 w-24 h-full bg-gradient-to-l from-white to-transparent pointer-events-none" />

        {/* The Moving Track */}
        <motion.div
          className="flex gap-4 w-max" // w-max ensures it doesn't wrap
          variants={tickerVariants}
          animate="animate"
          // Optional: Pause animation on hover for better UX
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
    </div>
  );
}
