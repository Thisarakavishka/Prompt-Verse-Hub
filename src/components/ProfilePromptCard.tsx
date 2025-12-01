"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { deletePrompt } from "@/app/actions/delete";
import { useState } from "react";

// Simple type definition for what we need
type Prompt = {
  id: number;
  title: string;
  imageUrl: string;
};

export default function ProfilePromptCard({ prompt }: { prompt: Prompt }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    // Basic confirmation
    if (confirm("Are you sure you want to delete this prompt?")) {
      setIsDeleting(true);
      await deletePrompt(prompt.id);
      setIsDeleting(false);
    }
  };

  return (
    <div className="relative group rounded-2xl overflow-hidden aspect-square border border-neutral-200 bg-neutral-100">
      <Image
        src={prompt.imageUrl}
        alt={prompt.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 50vw, 33vw"
      />

      {/* Overlay with Delete Button */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition-colors disabled:opacity-50 shadow-lg transform hover:scale-110 duration-200"
          title="Delete Prompt"
        >
          {isDeleting ? "..." : <Trash2 size={20} />}
        </button>
      </div>

      {/* Title Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-white text-sm font-medium truncate">
          {prompt.title}
        </p>
      </div>
    </div>
  );
}
