"use client";

import Image from "next/image";
import { Copy, Heart, Bookmark } from "lucide-react";

// Define the type for the prompt prop
export type Prompt = {
  id: number;
  title: string;
  prompt: string;
  imageUrl: string;
  likes: number;
  creator: string;
};

// Define the props for the component
type PromptCardProps = {
  prompt: Prompt;
};

export default function PromptCard({ prompt }: PromptCardProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.prompt);
    // Add a toast notification here later
    alert("Prompt copied to clipboard!");
  };

  return (
    <div className="relative rounded-2xl overflow-hidden aspect-[3/4] group">
      {/* Background Image */}
      <Image
        src={prompt.imageUrl}
        alt={prompt.title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />

      {/* Top Icons (Like & Save) */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30">
          <Heart size={18} />
        </button>
        <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30">
          <Bookmark size={18} />
        </button>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="font-bold text-white text-lg">{prompt.title}</h3>
            <p className="text-neutral-300 text-sm line-clamp-2">
              {prompt.prompt}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="flex-shrink-0 bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/30"
          >
            <Copy size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
