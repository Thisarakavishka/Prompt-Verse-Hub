"use client";

import Image from "next/image";
import { Copy, Check } from "lucide-react";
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
      className="relative rounded-[2rem] overflow-hidden aspect-square group cursor-pointer border border-neutral-200/60 bg-neutral-100"
      onClick={handleCardClick}
    >
      {/* Background Image */}
      <Image
        src={prompt.imageUrl}
        alt={prompt.title}
        fill
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Gradient Overlay - Made smoother */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

      {/* Top Badge */}
      <div className="absolute top-4 left-4 z-10">
        <div className="px-3 py-1 bg-white/20 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
          {prompt.model}
        </div>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 w-full p-5">
        <div className="flex justify-between items-end gap-3">
          <div className="overflow-hidden">
            <h3 className="font-bold text-white text-lg leading-tight truncate">
              {prompt.title}
            </h3>
            <p className="text-neutral-300 text-xs mt-1 line-clamp-1 font-mono opacity-80">
              {prompt.prompt}
            </p>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className={`relative flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md border border-white/10 transition-all duration-200 ${
              isCopied
                ? "bg-green-500 text-white"
                : "bg-white/10 text-white hover:bg-white/20"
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
                >
                  <Check size={16} />
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                >
                  <Copy size={16} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </div>
  );
}