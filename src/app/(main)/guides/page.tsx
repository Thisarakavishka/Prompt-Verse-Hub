// app/guides/page.tsx
"use client";

import { motion } from "framer-motion";
import { Camera, Zap, Edit3, Image as ImageIcon } from "lucide-react";

// --- Real Data ---
const guidesData = [
  {
    id: 1,
    icon: Camera,
    title: "Mastering Camera Lenses",
    description:
      "Learn how terms like '50mm', 'f/1.8', and 'telephoto' can dramatically change the look of your AI-generated images.",
  },
  {
    id: 2,
    icon: Zap,
    title: "The Art of Cinematic Lighting",
    description:
      "Use 'dramatic side lighting', 'rim light', and 'softbox' to create professional, moody, and stunning scenes.",
  },
  {
    id: 3,
    icon: Edit3,
    title: "Prompting for Styles",
    description:
      "A deep dive into artist styles. How to use 'in the style of', 'vaporwave', 'matte painting', and more.",
  },
  {
    id: 4,
    icon: ImageIcon,
    title: "Anatomy of a Perfect Prompt",
    description:
      "From subject to setting to style and parameters. We break down the formula for a perfect prompt every time.",
  },
];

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

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function GuidesPage() {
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
        Become a Prompt Master
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-neutral-600 text-center max-w-2xl mx-auto"
        variants={fadeUpVariants}
      >
        Learn the secrets behind crafting world-class prompts with these
        community-driven guides.
      </motion.p>

      {/* 2. Animated Grid of Guide Cards */}
      <motion.div
        className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
      >
        {guidesData.map((guide) => (
          <motion.div
            key={guide.id}
            variants={cardVariants}
            whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.05)" }}
            className="p-6 bg-white rounded-2xl shadow-lg shadow-neutral-500/10 border border-neutral-100"
          >
            <div className="flex-shrink-0 p-3 w-fit bg-gradient-to-br from-blue-400 to-blue-600 rounded-full shadow-md">
              <guide.icon size={24} className="text-white" />
            </div>
            <h3 className="mt-4 font-bold text-xl text-neutral-900">
              {guide.title}
            </h3>
            <p className="mt-2 text-base text-neutral-600">
              {guide.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
