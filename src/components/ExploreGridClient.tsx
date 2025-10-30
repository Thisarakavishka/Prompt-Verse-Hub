"use client"; 

import { motion } from "framer-motion";
import PromptCard, { Prompt } from "./PromptCard";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger animation for each card
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const},
  },
};

export default function ExploreGridClient({ prompts }: { prompts: Prompt[] }) {
  return (
    <motion.div
      // Ensures 3 columns on large screens
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      // Animate when it scrolls into view
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }} // Trigger animation when 10% is visible
    >
      {prompts.map((prompt) => (
        <motion.div key={prompt.id} variants={cardVariants}>
          <PromptCard prompt={prompt} />
        </motion.div>
      ))}
    </motion.div>
  );
}