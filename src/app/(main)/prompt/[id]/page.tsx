import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import BackButton from "@/components/BackButton";
import PromptActions from "@/components/PromptActions";
import PromptCard from "@/components/PromptCard";
import { Calendar, User, Layers, Hash } from "lucide-react";
import { prisma } from "@/lib/prisma";

// Helper
async function getPromptData(id: string) {
  const promptId = parseInt(id, 10);
  if (isNaN(promptId)) return null;

  return await prisma.prompt.findUnique({
    where: { id: promptId },
    include: { user: true },
  });
}

// Helper
async function getRelatedPrompts(currentId: number) {
  const related = await prisma.prompt.findMany({
    where: { id: { not: currentId } },
    take: 3,
    include: { user: true },
    orderBy: { views: "desc" },
  });

  return related.map((p) => ({
    id: p.id,
    title: p.title,
    prompt: p.prompt,
    imageUrl: p.imageUrl,
    likes: p.views,
    creator: p.user?.name || "Anonymous",
    model: p.model || "Unknown",
    tags: p.tags,
  }));
}

// --- FIXED METADATA ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>; // CHANGED: It is now a Promise
}): Promise<Metadata> {
  const { id } = await params; // CHANGED: Await it here
  const prompt = await getPromptData(id);

  if (!prompt) return { title: "Prompt Not Found" };
  return {
    title: `${prompt.title}`,
    description: `AI Prompt for ${prompt.title} using ${prompt.model}`,
  };
}

// --- FIXED PAGE COMPONENT ---
export default async function PromptDetailPage({
  params,
}: {
  params: Promise<{ id: string }>; // CHANGED: It is now a Promise
}) {
  const { id } = await params; // CHANGED: Await it here
  const prompt = await getPromptData(id);

  if (!prompt) {
    notFound();
  }

  const relatedPrompts = await getRelatedPrompts(prompt.id);

  const formattedDate = prompt.createdAt.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const creatorName = prompt.user?.name || "Anonymous";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-[500px] -z-10 overflow-hidden opacity-20 mask-image-b-transparent">
        <Image
          src={prompt.imageUrl}
          alt="Background Glow"
          fill
          className="object-cover blur-[80px] scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-white" />
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
        <BackButton href="/explore" label="Back to gallery" />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-neutral-200 border border-neutral-100">
              <Image
                src={prompt.imageUrl}
                alt={prompt.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-tight">
                {prompt.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-neutral-500">
                <div className="flex items-center gap-1.5 bg-neutral-100 px-3 py-1.5 rounded-full">
                  <User size={14} />
                  <span className="font-medium text-neutral-900">
                    {creatorName}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{formattedDate}</span>
                </div>
              </div>
            </div>

            {/* Prompt Box */}
            <div className="p-6 bg-neutral-50 border border-neutral-200 rounded-2xl shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-bold uppercase text-neutral-400 tracking-widest">
                  The Prompt
                </h2>
              </div>
              <p className="text-base md:text-lg text-neutral-800 font-mono whitespace-pre-wrap leading-relaxed selection:bg-orange-100">
                {prompt.prompt}
              </p>
              <div className="mt-6 pt-4 border-t border-neutral-200">
                <PromptActions promptText={prompt.prompt} />
              </div>
            </div>

            {/* Tech Details */}
            <div className="p-6 bg-white border border-neutral-100 rounded-2xl shadow-sm">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Layers size={18} className="text-neutral-400" />
                Configuration
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-neutral-50">
                  <span className="text-neutral-500 text-sm">AI Model</span>
                  <span className="font-medium text-neutral-900 bg-neutral-100 px-3 py-1 rounded-md text-sm">
                    {prompt.model || "Unknown"}
                  </span>
                </div>

                <div className="pt-2">
                  <span className="text-neutral-500 text-sm block mb-3">
                    Tags
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {prompt.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-neutral-200 text-neutral-600 text-xs font-medium rounded-full hover:border-orange-200 hover:text-orange-600 transition-colors"
                      >
                        <Hash size={10} />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Prompts */}
        <div className="mt-24 border-t border-neutral-200 pt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">You might also like</h2>
            <Link
              href="/explore"
              className="text-sm font-medium text-neutral-500 hover:text-black"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPrompts.map((related) => (
              <div
                key={related.id}
                className="transform hover:-translate-y-1 transition-transform duration-300"
              >
                <PromptCard prompt={related} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
