// app/(main)/create/page.tsx
"use client";

import { createPrompt } from "@/app/actions/upload"; // Import the action we made
import { Upload, X, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import Image from "next/image";

export default function CreatePage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle Image Selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  // Handle Drag & Drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && fileInputRef.current) {
      fileInputRef.current.files = e.dataTransfer.files; // Manually set input files
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  // Handle Form Submission
  const handleSubmit = async (formData: FormData) => {
    setIsPending(true);
    // The server action 'createPrompt' will handle the rest and redirect
    await createPrompt(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900">
          Share your Prompt
        </h1>
        <p className="text-neutral-500 mt-2">
          Upload your AI generation and help others learn how you made it.
        </p>
      </div>

      <form action={handleSubmit} className="space-y-8">
        {/* --- 1. IMAGE UPLOAD AREA --- */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-neutral-700">
            Image
          </label>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${
              preview
                ? "border-orange-200 bg-orange-50/50"
                : "border-neutral-200 hover:border-neutral-400"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              name="image"
              accept="image/*"
              required
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            {preview ? (
              <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-sm">
                <Image
                  src={preview}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setPreview(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="absolute top-2 right-2 p-1 bg-white/90 rounded-full shadow-sm hover:bg-white text-red-500 z-10"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 py-4">
                <div className="p-3 bg-neutral-100 rounded-full">
                  <Upload size={24} className="text-neutral-500" />
                </div>
                <div>
                  <p className="font-medium text-neutral-900">
                    Click or drag image
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    JPG, PNG, WEBP up to 5MB
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* --- 2. TITLE --- */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Title
          </label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Cyberpunk City at Night"
            required
            className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none transition-all"
          />
        </div>

        {/* --- 3. PROMPT TEXT --- */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            The Prompt
          </label>
          <textarea
            name="prompt"
            rows={4}
            placeholder="Describe the prompt you used..."
            required
            className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none transition-all resize-y"
          />
        </div>

        {/* --- 4. DETAILS GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              AI Model
            </label>
            <select
              name="model"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none appearance-none"
            >
              <option value="Midjourney v6">Midjourney v6</option>
              <option value="DALL-E 3">DALL-E 3</option>
              <option value="Stable Diffusion XL">Stable Diffusion XL</option>
              <option value="Flux.1">Flux.1</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              name="tags"
              placeholder="neon, 8k, realistic..."
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none transition-all"
            />
          </div>
        </div>

        {/* --- SUBMIT BUTTON --- */}
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-neutral-900 text-white font-medium px-4 py-4 rounded-xl hover:bg-neutral-800 transition-colors shadow-lg shadow-neutral-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isPending ? (
            <>
              <Loader2 size={20} className="animate-spin" /> Uploading...
            </>
          ) : (
            "Share Prompt"
          )}
        </button>
      </form>
    </div>
  );
}
