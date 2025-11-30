// app/about/page.tsx
"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react"; // Removed Code and Users

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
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

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function AboutPage() {
  return (
    <motion.div
      className="w-full max-w-4xl mx-auto p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Animated Header */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center"
        variants={fadeUpVariants}
      >
        The Open-Source Prompt Library
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-neutral-600 text-center max-w-2xl mx-auto"
        variants={fadeUpVariants}
      >
        {/* FIXED APOSTROPHES HERE */}
        PromptVerse was built on a simple idea: creativity shouldn&apos;t be a
        secret. We&apos;re building a transparent, community-driven library to
        help everyone learn the art of AI.
      </motion.p>

      {/* 2. "How it Works" Section */}
      <motion.div
        className="mt-16 p-8 bg-white rounded-2xl shadow-lg shadow-neutral-500/10 border border-neutral-100"
        variants={fadeUpVariants}
      >
        <h2 className="text-3xl font-bold text-center">How It Works</h2>
        <motion.ol className="mt-8 space-y-6" variants={containerVariants}>
          <motion.li className="flex items-start gap-4" variants={stepVariants}>
            <CheckCircle
              size={24}
              className="text-green-500 flex-shrink-0 mt-1"
            />
            <div>
              <h4 className="font-semibold text-lg">1. Explore & Discover</h4>
              <p className="text-neutral-600">
                Browse thousands of prompts submitted by other users. See the
                exact text, style, and settings they used.
              </p>
            </div>
          </motion.li>
          <motion.li className="flex items-start gap-4" variants={stepVariants}>
            <CheckCircle
              size={24}
              className="text-green-500 flex-shrink-0 mt-1"
            />
            <div>
              <h4 className="font-semibold text-lg">2. Learn & Create</h4>
              <p className="text-neutral-600">
                {/* FIXED APOSTROPHE HERE */}
                Use what you&apos;ve learned to create your own amazing images.
                Our guides provide extra tips on lighting, style, and
                composition.
              </p>
            </div>
          </motion.li>
          <motion.li className="flex items-start gap-4" variants={stepVariants}>
            <CheckCircle
              size={24}
              className="text-green-500 flex-shrink-0 mt-1"
            />
            <div>
              <h4 className="font-semibold text-lg">3. Share & Teach</h4>
              <p className="text-neutral-600">
                Did you create something amazing? Submit your prompt and artwork
                to the gallery to teach others and contribute to the community.
              </p>
            </div>
          </motion.li>
        </motion.ol>
      </motion.div>

      {/* 3. Join Us CTA (Still commented out) */}
      {/* <motion.div
        className="mt-16 text-center"
        variants={fadeUpVariants}
      >
        <h2 className="text-3xl font-bold">Join the Community</h2>
        <p className="mt-3 text-lg text-neutral-600">
          This project is built for you.
        </p>
        <motion.button
          className="mt-6 flex items-center gap-2 mx-auto bg-neutral-900 text-white text-base font-medium px-6 py-3 rounded-full hover:bg-neutral-700 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Code size={18} />
          View on GitHub
        </motion.button>
      </motion.div> */}
    </motion.div>
  );
}
