import Image from "next/image";
import promptsData from "@/data/prompts.json";
import { Prompt } from "@/components/PromptCard";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import BackButton from "@/components/BackButton";
import PromptActions from "@/components/PromptActions";

async function getPromptData(id: string): Promise<Prompt | undefined> {
  const promptId = parseInt(id, 10);
  if (isNaN(promptId)) return undefined;
  // Make sure the data structure in prompts.json matches the Prompt type
  // Cast to 'any' temporarily if TS complains about missing fields during development
  // In production, ensure data and type match perfectly
  return (promptsData as any[]).find((p) => p.id === promptId);
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const prompt = await getPromptData(params.id);
  if (!prompt) return { title: "Prompt Not Found" };
  return {
    title: `${prompt.title}`,
    description: `Details for the AI prompt: ${prompt.prompt.substring(
      0,
      100
    )}...`,
  };
}

export default async function PromptDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const prompt = await getPromptData(params.id);

  if (!prompt) {
    notFound();
  }

  // Example placeholder date
  const postDate = new Date(2025, 9, 28); // Simulating October 28, 2025
  const formattedDate = postDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
      <BackButton href="/explore" label="Back to gallery" />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* --- Left Column: Image --- */}
        <div className="relative aspect-square md:aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-neutral-200/50">
          <Image
            src={prompt.imageUrl}
            alt={prompt.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
          />
        </div>

        {/* --- Right Column: Details --- */}
        <div className="flex flex-col gap-5">
          {/* Header */}
          <div>
            <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider border border-neutral-300 rounded-full px-3 py-1">
              Prompt Detail
            </span>
            <h1 className="mt-4 text-3xl md:text-4xl font-bold">
              {prompt.title}
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Shared by{" "}
              <span className="font-medium text-neutral-700">
                {prompt.creator}
              </span>
              {" · "} Posted on {formattedDate}
            </p>
          </div>

          {/* Prompt Box */}
          <div className="mt-4 p-5 bg-white border border-neutral-200/80 rounded-2xl shadow-sm">
            <h2 className="text-xs font-semibold uppercase text-neutral-500 mb-2 tracking-wider">
              Prompt
            </h2>
            <p className="text-base text-neutral-800 font-mono whitespace-pre-wrap leading-relaxed">
              {prompt.prompt}
            </p>
            <PromptActions promptText={prompt.prompt} />
          </div>

          {/* Model & Tags Box */}
          <div className="mt-4 p-5 bg-white border border-neutral-200/80 rounded-2xl shadow-sm">
            <h2 className="text-xs font-semibold uppercase text-neutral-500 mb-2 tracking-wider">
              Model
            </h2>
            <p className="text-base text-neutral-800 font-medium">
              {/* Display model - Added check for existence */}
              {prompt.model ? (
                prompt.model
              ) : (
                <span className="text-neutral-500 italic">Not specified</span>
              )}
            </p>

            <h2 className="mt-5 text-xs font-semibold uppercase text-neutral-500 mb-2 tracking-wider">
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {/* Display tags - Added check for existence and length */}
              {prompt.tags && prompt.tags.length > 0 ? (
                prompt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <span className="text-neutral-500 text-sm italic">
                  No tags provided
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
