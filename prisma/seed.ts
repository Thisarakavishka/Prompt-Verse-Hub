// prisma/seed.ts

import { PrismaClient } from "@prisma/client";
import promptsData from "../src/data/prompts.json"; 
// ^ Make sure this path is correct based on where your json is!

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seeding...");

  // Loop through every dummy prompt
  for (const item of promptsData) {
    
    // 1. Create a Fake User (so the prompt has an owner)
    const user = await prisma.user.upsert({
      where: { email: `dummy_${item.creator.replace('@', '')}@example.com` },
      update: {},
      create: {
        email: `dummy_${item.creator.replace('@', '')}@example.com`,
        name: item.creator,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${item.creator}`, // Random Avatar
      },
    });

    // 2. Save the Prompt
    await prisma.prompt.create({
      data: {
        title: item.title,
        prompt: item.prompt,
        imageUrl: item.imageUrl,
        model: item.model || "Unknown Model", // Fallback if dummy data is missing model
        tags: item.tags || [],
        views: item.likes || 0, 
        userId: user.id,   
      },
    });
    
    console.log(`✅ Added: ${item.title}`);
  }

  console.log("🏁 Database populated with dummy data!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });