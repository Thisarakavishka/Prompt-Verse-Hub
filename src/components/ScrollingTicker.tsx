"use client";

import { motion } from "framer-motion";

// The dummy data lives inside this component
const dummyKeywords = [
  "Photorealistic",
  "Cyberpunk",
  "Fantasy",
  "8K",
  "Cinematic Lighting",
  "Vaporwave",
  "Anime Style",
  "Matte Painting",
  "Low Poly",
  "Surrealism",
  "Octane Render",
];

const tickerSectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.7, // Wait for hero to animate in
    },
  },
};

export default function ScrollingTicker() {
  const duplicatedKeywords = [...dummyKeywords, ...dummyKeywords];

  return (
    <motion.div
      className="relative z-10 w-full max-w-6xl mx-auto mt-10 md:mt-10 p-4"
      variants={tickerSectionVariants}
      initial="hidden"
      animate="visible"
    >
      <h3 className="text-center text-sm font-semibold text-neutral-600 uppercase tracking-widest mb-4">
        Trending Styles & Keywords
      </h3>

      {/* This is the ticker itself */}
      <div className="w-full overflow-hidden relative">
        {/* This applies a fade-out effect to the left and right edges */}
        <div className="absolute top-0 left-0 z-10 w-20 h-full bg-gradient-to-r from-white to-transparent" />
        <div className="absolute top-0 right-0 z-10 w-20 h-full bg-gradient-to-l from-white to-transparent" />

        <motion.div
          className="flex gap-4"
          animate={{
            x: ["-100%", "0%"], // Animate from the end of the first list to the start
          }}
          transition={{
            ease: "linear",
            duration: 30, // Adjust duration to change speed
            repeat: Infinity,
          }}
        >
          {duplicatedKeywords.map((keyword, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-5 py-2 rounded-full border border-neutral-200 bg-neutral-50/80"
            >
              <span className="font-mono text-sm font-medium text-neutral-700">
                {keyword}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
