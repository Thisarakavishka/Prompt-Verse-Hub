"use client";

import { motion } from "framer-motion";
import PromptCard, { Prompt } from "@/components/PromptCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function PromptGrid({ prompts }: { prompts: Prompt[] }) {
  return (
    <motion.div
      // UPDATED: Changed grid layout to always be max 3 columns
      className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      // Changed animate to whileInView for scroll animation
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }} // Start animation when 10% is visible
    >
      {prompts.map((prompt) => (
        <motion.div key={prompt.id} variants={cardVariants}>
          <PromptCard prompt={prompt} />
        </motion.div>
      ))}
    </motion.div>
  );
}
