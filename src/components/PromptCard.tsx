"use client";

import Image from "next/image";
import { Copy, Heart, Bookmark, Check } from "lucide-react"; // Added Check icon
import { motion, AnimatePresence } from "framer-motion"; // Added AnimatePresence
import { useState } from "react"; // Added useState
import { useRouter } from "next/navigation"; // Added useRouter

export type Prompt = {
  id: number; // Keep as number if your data uses numbers
  title: string;
  prompt: string;
  imageUrl: string;
  likes: number;
  creator: string;
};

type PromptCardProps = {
  prompt: Prompt;
};

export default function PromptCard({ prompt }: PromptCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const router = useRouter();

  const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Prevent card navigation when clicking the button
    navigator.clipboard.writeText(prompt.prompt);
    setIsCopied(true);
    // Reset the copied state after 2 seconds
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  // --- Handlers to stop propagation on other buttons ---
  const handleLike = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    // Add like logic here later
    console.log("Liked!");
  };

  const handleBookmark = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    // Add bookmark logic here later
    console.log("Bookmarked!");
  };
  // --- End Handlers ---

  const handleCardClick = () => {
    router.push(`/prompt/${prompt.id}`); // Navigate to detail page
  };

  return (
    // Added onClick for navigation and cursor-pointer
    <div
      className="relative rounded-2xl overflow-hidden aspect-[3/4] group cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Background Image */}
      <Image
        src={prompt.imageUrl}
        alt={prompt.title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Top Icons (Like & Save) - Added stopPropagation */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleLike}
          className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors"
          aria-label="Like prompt"
        >
          <Heart size={18} />
        </button>
        <button
          onClick={handleBookmark}
          className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors"
          aria-label="Bookmark prompt"
        >
          <Bookmark size={18} />
        </button>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex justify-between items-end gap-2">
          {/* Text Content */}
          <div className="overflow-hidden">
            {" "}
            {/* Added overflow-hidden */}
            <h3 className="font-bold text-white text-lg truncate">
              {prompt.title}
            </h3>{" "}
            {/* Added truncate */}
            <p className="text-neutral-300 text-sm line-clamp-2">
              {prompt.prompt}
            </p>
          </div>

          {/* Copy Button & Notification Area */}
          <div className="relative flex-shrink-0">
            <button
              onClick={handleCopy}
              className={`p-3 rounded-full text-white transition-colors duration-200 ${
                isCopied
                  ? "bg-green-500/80 hover:bg-green-600/80" // Green when copied
                  : "bg-white/20 hover:bg-white/30 backdrop-blur-md" // Default style
              }`}
              aria-label="Copy prompt"
            >
              {/* Animate between Copy and Check icon */}
              <AnimatePresence mode="wait" initial={false}>
                {isCopied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Check size={18} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Copy size={18} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* "Copied!" Notification Text (Optional) */}
            <AnimatePresence>
              {isCopied && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/70 text-white text-xs rounded"
                >
                  Copied!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
