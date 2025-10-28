// app/explore/page.tsx
"use client";

import { motion } from "framer-motion";
import PromptCard, { Prompt } from "@/components/PromptCard"; // Using the component you provided

// --- Real Data (Matching your Prompt type) ---
const dummyPrompts: Prompt[] = [
  {
    id: 1,
    title: "Cyberpunk Cityscape",
    prompt:
      "A vast, rainy cyberpunk city at night, neon signs reflecting on the wet streets, flying vehicles, 8K, cinematic...",
    imageUrl:
      "https://images.unsplash.com/photo-1542856391-d5f9fd94033c?q=80&w=800",
    likes: 241,
    creator: "@neoscape",
  },
  {
    id: 2,
    title: "Enchanted Forest",
    prompt:
      "A mystical forest with glowing mushrooms, ancient trees with faces, ethereal mist, a small fairy in the distance, fantasy art...",
    imageUrl:
      "https://images.unsplash.com/photo-1516214056220-3312c1184337?q=80&w=800",
    likes: 198,
    creator: "@artdreamer",
  },
  {
    id: 3,
    title: "Photorealistic Portrait",
    prompt:
      "Close-up portrait of an old man, detailed wrinkles, sharp focus, watery eyes, dramatic side lighting, 50mm lens, f/1.8...",
    imageUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800",
    likes: 452,
    creator: "@lensmaster",
  },
  {
    id: 4,
    title: "Abstract Vaporwave",
    prompt:
      "A 3D render of a surreal landscape, pink grid floor, 80s sun, chrome statue, palm trees, vaporwave aesthetic...",
    imageUrl:
      "https://images.unsplash.com/photo-1563291074-2c8821601362?q=80&w=800",
    likes: 122,
    creator: "@retro",
  },
  {
    id: 5,
    title: "Samurai Duel",
    prompt:
      "Two samurais dueling in a bamboo forest, dynamic pose, motion blur, Kurosawa style, black and white, high contrast...",
    imageUrl:
      "https://images.unsplash.com/photo-1594270405103-93666b6ea081?q=80&w=800",
    likes: 301,
    creator: "@kurosawa",
  },
  {
    id: 6,
    title: "Cosmic Nebula",
    prompt:
      "A beautiful deep space nebula, vibrant colors, clusters of stars, Hubble telescope style, space art, 4K...",
    imageUrl:
      "https://images.unsplash.com/photo-1462331940025-496dfB44e4d7?q=80&w=800",
    likes: 589,
    creator: "@hubble",
  },
  {
    id: 7,
    title: "Minimalist Interior",
    prompt:
      "A modern, minimalist living room, scandinavian design, neutral colors, large window with natural light, clean lines...",
    imageUrl:
      "https://images.unsplash.com/photo-1501876725168-00c445821c9e?q=80&w=800",
    likes: 176,
    creator: "@cleanlines",
  },
  {
    id: 8,
    title: "Gothic Castle",
    prompt:
      "A dark, ominous gothic castle on a cliff, full moon, bats flying, dramatic, stormy sky, fantasy, Bram Stoker style...",
    imageUrl:
      "https://images.unsplash.com/photo-1576798075487-313b3e69f783?q=80&w=800",
    likes: 215,
    creator: "@dracula",
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Each card will appear 0.1s after the last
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

// This variant will be applied to the wrapper of your card
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ExplorePage() {
  return (
    <motion.div
      className="w-full max-w-6xl mx-auto p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Animated Header */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-center"
        variants={fadeUpVariants}
      >
        Explore the PromptVerse
      </motion.h1>
      <motion.p
        className="mt-4 text-lg text-neutral-600 text-center max-w-2xl mx-auto"
        variants={fadeUpVariants}
      >
        Discover thousands of most famous generated prompts. Find your inspiration
        and start creating.
      </motion.p>

      {/* 2. Animated Grid of Cards */}
      <motion.div
        className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        variants={containerVariants}
      >
        {dummyPrompts.map((prompt) => (
          // We wrap your PromptCard in a motion.div to animate it
          <motion.div key={prompt.id} variants={cardVariants}>
            <PromptCard prompt={prompt} />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
