"use client";

import Image from "next/image";
import { Copy, Heart, Bookmark, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export type Prompt = {
  id: number;
  title: string;
  prompt: string;
  imageUrl: string;
  likes: number;
  creator: string;
  model: string;
  tags: string[];
};

type PromptCardProps = {
  prompt: Prompt;
};

export default function PromptCard({ prompt }: PromptCardProps) {
  const [isCopied, setIsCopied] = useState(false);
  const router = useRouter();

  const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.prompt);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  const handleCardClick = () => {
    router.push(`/prompt/${prompt.id}`);
  };

  return (
    <div
      // CHANGED: aspect-[4/5] -> aspect-square
      className="relative rounded-4xl overflow-hidden aspect-square group cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Background Image */}
      <Image
        src={prompt.imageUrl}
        alt={prompt.title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Top Content */}
      <div className="absolute top-4 left-4 z-10">
        {" "}
        {/* Positioned top-left */}
        <p className="px-2.5 py-1 bg-black/50 backdrop-blur-md text-white text-xs font-medium rounded-full">
          {" "}
          {/* Badge styling */}
          {prompt.model}
        </p>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex justify-between items-end gap-2">
          <div className="overflow-hidden">
            <h3 className="font-bold text-white text-lg truncate">
              {prompt.title}
            </h3>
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
                  ? "bg-green-500/80 hover:bg-green-600/80"
                  : "bg-white/20 hover:bg-white/30 backdrop-blur-md"
              }`}
              aria-label="Copy prompt"
            >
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
            <AnimatePresence>
              {isCopied && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/70 text-white text-xs rounded whitespace-nowrap"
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
