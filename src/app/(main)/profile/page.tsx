import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ProfilePromptCard from "@/components/ProfilePromptCard";

export default async function ProfilePage() {
  const session = await auth();

  // Protect the page
  if (!session?.user) {
    redirect("/login");
  }

  // Fetch prompts ONLY for this user
  const myPrompts = await prisma.prompt.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-12">
        {session.user.image ? (
          <Image
            src={session.user.image}
            alt="Profile"
            width={100}
            height={100}
            className="rounded-full border-4 border-white shadow-lg"
          />
        ) : (
          <div className="w-24 h-24 bg-neutral-200 rounded-full border-4 border-white shadow-lg" />
        )}
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold">{session.user.name}</h1>
          <p className="text-neutral-500">{session.user.email}</p>
          <div className="mt-4 inline-flex px-4 py-1 bg-neutral-100 rounded-full text-sm font-medium text-neutral-600">
            {myPrompts.length} Prompts Shared
          </div>
        </div>
      </div>

      {/* Uploads Grid */}
      <div className="border-t border-neutral-200 pt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">My Uploads</h2>
          <Link
            href="/create"
            className="text-sm font-medium text-white bg-neutral-900 px-4 py-2 rounded-full hover:bg-neutral-800 transition-colors"
          >
            Upload New
          </Link>
        </div>

        {myPrompts.length === 0 ? (
          <div className="text-center py-20 bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-200">
            <p className="text-neutral-500 font-medium">
              {/* FIXED: Changed ' to &apos; */}
              You haven&apos;t uploaded any prompts yet.
            </p>
            <p className="text-sm text-neutral-400 mt-1">
              Share your first creation with the world.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {myPrompts.map((prompt) => (
              <ProfilePromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}