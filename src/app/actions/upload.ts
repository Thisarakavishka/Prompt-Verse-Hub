"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { v2 as cloudinary } from "cloudinary";
import { redirect } from "next/navigation";

// 1. Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- FIX: Define the expected response type ---
type UploadResult = {
  secure_url: string;
};

export async function createPrompt(formData: FormData) {
  // 2. Security Check: Is user logged in?
  const session = await auth();
  if (!session || !session.user || !session.user.id) {
    throw new Error("You must be logged in to create a prompt.");
  }

  // 3. Extract Data from Form
  const title = formData.get("title") as string;
  const promptText = formData.get("prompt") as string;
  const model = formData.get("model") as string;
  const tagsString = formData.get("tags") as string;
  const imageFile = formData.get("image") as File;

  // Basic validation
  if (!imageFile || !title || !promptText) {
    throw new Error("Missing required fields");
  }

  // 4. Upload Image to Cloudinary
  const arrayBuffer = await imageFile.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // --- FIX: Use the specific type instead of 'any' ---
  const uploadResult = await new Promise<UploadResult>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder: "hotprompts",
          resource_type: "image",
          transformation: [{ width: 1000, crop: "limit" }],
        },
        (error, result) => {
          if (error || !result) reject(error);
          else resolve(result as UploadResult); // Cast result to our type
        }
      )
      .end(buffer);
  });

  // 5. Process Tags
  const tags = tagsString
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);

  // 6. Save to Vercel Postgres Database
  await prisma.prompt.create({
    data: {
      title,
      prompt: promptText,
      model: model || "Unknown",
      tags: tags,
      imageUrl: uploadResult.secure_url, // Now TypeScript knows this exists!
      userId: session.user.id,
    },
  });

  // 7. Success! Redirect to Home
  redirect("/");
}
