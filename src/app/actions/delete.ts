"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { v2 as cloudinary } from "cloudinary"; // Import Cloudinary
import { revalidatePath } from "next/cache";

// Configure Cloudinary (Same as upload.ts)
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function deletePrompt(promptId: number) {
  const session = await auth();

  if (!session || !session.user || !session.user.id) {
    throw new Error("Unauthorized");
  }

  // 1. Get the prompt FIRST so we have the Image URL
  const prompt = await prisma.prompt.findUnique({
    where: { id: promptId },
  });

  if (!prompt || prompt.userId !== session.user.id) {
    throw new Error("You are not authorized to delete this prompt.");
  }

  // 2. Extract Public ID from Cloudinary URL
  // Example URL: https://res.cloudinary.com/.../upload/v1234/hotprompts/abcde.jpg
  // We need: "hotprompts/abcde"
  const imageUrl = prompt.imageUrl;
  const urlParts = imageUrl.split("/");
  const fileName = urlParts.pop(); // "abcde.jpg"
  const folderName = urlParts.pop(); // "hotprompts" (or whatever folder structure)

  if (fileName && folderName) {
    const publicId = `${folderName}/${fileName.split(".")[0]}`; // "hotprompts/abcde"

    // 3. Delete from Cloudinary
    await cloudinary.uploader.destroy(publicId);
  }

  // 4. Delete from Database
  await prisma.prompt.delete({
    where: { id: promptId },
  });

  // 5. Refresh
  revalidatePath("/profile");
  revalidatePath("/"); // Also refresh home in case it was trending
}
