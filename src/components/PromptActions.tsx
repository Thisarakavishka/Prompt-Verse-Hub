"use client";

import { useState } from 'react';
import { Copy, Check, Play } from 'lucide-react'; // Added Play icon
import { motion, AnimatePresence } from 'framer-motion';

export default function PromptActions({ promptText }: { promptText: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
  };

  // Placeholder for "Try This" functionality
  const handleTryThis = () => {
    console.log("Try This clicked!");
    // You could link to an AI generator here
  };

  return (
    <div className="flex gap-3 mt-4">
      <button
        onClick={handleCopy}
        className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
          isCopied
            ? 'bg-green-600 text-white hover:bg-green-700'
            : 'bg-neutral-800 text-white hover:bg-neutral-700'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isCopied ? (
            <motion.div
              key="check"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <Check size={16} />
            </motion.div>
          ) : (
            <motion.div
              key="copy"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <Copy size={16} />
            </motion.div>
          )}
        </AnimatePresence>
        <span>{isCopied ? 'Copied!' : 'Copy'}</span>
      </button>
    </div>
  );
}
