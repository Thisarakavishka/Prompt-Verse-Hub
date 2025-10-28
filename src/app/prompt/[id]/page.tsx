import Image from "next/image";
import promptsData from "@/data/prompts.json";
import { Prompt } from "@/components/PromptCard";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import BackButton from "@/components/BackButton"; // Import BackButton
import PromptActions from "@/components/PromptActions"; // Import PromptActions

// Function to get prompt data (unchanged)
async function getPromptData(id: string): Promise<Prompt | undefined> {
  const promptId = parseInt(id, 10);
  if (isNaN(promptId)) return undefined;
  // In a real app, ensure your IDs in prompts.json match the type (number vs string)
  // For this example, we assume prompts.json uses numbers for IDs.
  return promptsData.find((p) => p.id === promptId);
}

// Generate metadata dynamically (unchanged)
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

  // Example: Add a placeholder post date if your data doesn't have it
  const postDate = new Date(2025, 9, 28); // Simulating October 28, 2025
  const formattedDate = postDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
      {/* Back Button */}
      <BackButton href="/explore" label="Back to gallery" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* --- Left Column: Image --- */}
        {/* Added rounded-lg and border for closer match */}
        <div className="relative aspect-square md:aspect-[3/4] rounded-lg overflow-hidden shadow-lg border border-neutral-200/50">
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
            {/* Adjusted header style to match screenshot */}
            <span className="text-xs font-semibold uppercase text-neutral-500 tracking-wider">
              Prompt Detail
            </span>
            <h1 className="mt-1 text-3xl md:text-4xl font-bold">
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

          {/* Prompt Box - Adjusted style */}
          <div className="mt-4 p-5 bg-white border border-neutral-200/80 rounded-lg shadow-sm">
            <h2 className="text-xs font-semibold uppercase text-neutral-500 mb-2 tracking-wider">
              Prompt
            </h2>
            <p className="text-base text-neutral-800 font-mono whitespace-pre-wrap leading-relaxed">
              {prompt.prompt}
            </p>
            {/* Action Buttons (Client Component) */}
            <PromptActions promptText={prompt.prompt} />
          </div>

          {/* Removed Likes Section */}

          {/* Placeholder for Model/Tool and Tags (can uncomment later) */}
          {/*
          <div className="mt-4 p-5 bg-white border border-neutral-200/80 rounded-lg shadow-sm">
             <h2 className="text-xs font-semibold uppercase text-neutral-500 mb-2 tracking-wider">Model or Tool</h2>
             <p className="text-base text-neutral-800 font-medium">ChatGPT</p> // Example
             <h2 className="text-xs font-semibold uppercase text-neutral-500 mb-2 mt-4 tracking-wider">Tags</h2>
             <div className="flex flex-wrap gap-2">
               <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded">Cinematic</span>
               <span className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs font-medium rounded">Portrait</span>
             </div>
          </div>
          */}
        </div>
      </div>
    </div>
  );
}
