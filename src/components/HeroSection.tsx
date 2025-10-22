"use client";

import { motion } from "framer-motion";
import { Sparkles, Code, Image as ImageIcon, Plus } from "lucide-react";
import PromptShowcaseCard from "./PromptShowcaseCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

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

export default function HeroSection() {
  const headlineText = "Where Creativity Gets a Kickstart.";
  const paragraphText =
    "Stop guessing. Browse thousands of community-tested prompts to create stunning AI art, videos, and more. Find your inspiration, then share your own.";

  return (
    <motion.section
      className="relative w-full max-w-6xl mx-auto p-4 py-24 md:py-32 overflow-hidden mt-10"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* --- Left Side: Text Content (Unchanged) --- */}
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

          <motion.button
            className="mt-10 flex items-center gap-2 bg-neutral-900 text-white text-base font-medium px-6 py-3 rounded-full hover:bg-neutral-700 transition-colors shadow-lg"
            variants={fadeUpVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(28, 25, 23, 0.4)",
                "0 0 0 15px rgba(28, 25, 23, 0)",
                "0 0 0 0 rgba(28, 25, 23, 0.4)",
              ],
              y: [0, -5, 0],
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              },
              y: {
                duration: 0.8,
                repeat: Infinity,
                ease: "easeOut",
                delay: 1.2,
              },
            }}
          >
            <Plus size={18} />
            Submit a Prompt
          </motion.button>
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
            className="top-1/3 right-0 rotate-[-8deg]" // Flipped rotation
          />
          <PromptShowcaseCard
            icon={<Code className="text-black" />}
            title="Cyberpunk Alley"
            prompt="--ar 16:9, neon signs, rainy, retro..."
            className="bottom-0 left-1/4 rotate-[5deg]" // Flipped rotation
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
