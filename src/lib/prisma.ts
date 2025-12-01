import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// 1. Get the Non-Pooling URL from environment
let dbUrl = process.env.POSTGRES_URL_NON_POOLING;

// 2. Force long timeouts if running locally
if (process.env.NODE_ENV !== 'production' && dbUrl) {
  const separator = dbUrl.includes('?') ? '&' : '?';
  // CHANGED: Added 'pool_timeout=60' to fix the specific error you are seeing
  dbUrl = `${dbUrl}${separator}connect_timeout=60&pool_timeout=60`;
}

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["warn", "error"], 
    datasources: {
      db: {
        url: dbUrl, // Uses the modified URL with 60s timeout
      },
    },
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;