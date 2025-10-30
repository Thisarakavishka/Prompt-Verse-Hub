"use client";

import { motion } from "framer-motion";
import { Sparkles, Code, Image as ImageIcon, ArrowDown } from "lucide-react";
import PromptShowcaseCard from "./PromptShowcaseCard";

// --- Animation Variants (Unchanged) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};
// ... (all other variants are correct)
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const headlineVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.03 } },
};
const letterVariants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};
const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};
const visualsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};
// --- End Variants ---

export default function HeroSection() {
  const headlineText = "Where Creativity Gets a Kickstart.";
  const paragraphText =
    "Stop guessing. Browse thousands of community-tested prompts to create stunning AI art, videos, and more. Find your inspiration, then share your own.";

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight * 0.9,
      behavior: "smooth",
    });
  };

  return (
    // --- THIS IS THE MAIN FIX ---
    <motion.section
      className="relative w-full max-w-6xl mx-auto p-4 flex flex-col justify-center overflow-hidden"
      style={{ minHeight: "calc(100vh - 7rem)" }} // 7rem = pt-28 from layout.tsx
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* --- Left Side: Text Content --- */}
        <motion.div
          className="flex flex-col items-center md:items-start text-center md:text-left"
          variants={textContainerVariants}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold max-w-lg leading-tight"
            variants={headlineVariants}
            aria-label={headlineText}
          >
            {headlineText.split("").map((char, index) => (
              <motion.span
                key={index}
                className="inline-block"
                variants={letterVariants}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            className="mt-6 text-lg md:text-xl text-neutral-600 max-w-lg"
            variants={fadeUpVariants}
          >
            {paragraphText}
          </motion.p>
        </motion.div>

        {/* --- Right Side: Visual Showcase (Unchanged) --- */}
        <motion.div
          className="relative h-80 hidden md:block"
          variants={visualsContainerVariants}
        >
          <PromptShowcaseCard
            icon={<ImageIcon className="text-pink-500" />}
            title="Photorealistic Portrait"
            prompt="8k, sharp focus, f/1.8, cinematic..."
            className="top-0 left-10 rotate-[-10deg]"
          />
          <PromptShowcaseCard
            icon={<Sparkles className="text-yellow-500" />}
            title="Fantasy Landscape"
            prompt="Ethereal, glowing mist, matte painting..."
            className="top-1/3 right-0 rotate-[-8deg]"
          />
          <PromptShowcaseCard
            icon={<Code className="text-black" />}
            title="Cyberpunk Alley"
            prompt="--ar 16:9, neon signs, rainy, retro..."
            className="bottom-0 left-1/4 rotate-[5deg]"
          />
        </motion.div>
      </div>

      {/* --- SCROLL BUTTON FIX --- */}
      <motion.button
        onClick={handleScrollDown}
        // Changed mt-20 to bottom-12
        className="absolute bottom-12 left-1/2 -translate-x-1/2 p-2 rounded-full text-neutral-600 hover:text-black hover:bg-neutral-100 transition-colors"
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.5, duration: 0.6 }}
        aria-label="Scroll down"
      >
        <motion.div
          animate={{
            y: [0, 8, 0], // Bouncing animation
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.button>
    </motion.section>
  );
}