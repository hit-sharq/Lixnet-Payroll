import { PrismaClient } from '@prisma/client';
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error("DATABASE_URL not set");
    process.exit(1);
  }

  // Append connection timeout to URL if not present
  const url = new URL(connectionString);
  if (!url.searchParams.has('connect_timeout') && url.protocol.startsWith('postgres')) {
    url.searchParams.set('connect_timeout', '30');
    url.searchParams.set('statement_timeout', '60000');
    url.searchParams.set('idle_in_transaction_session_timeout', '60000');
  }

  const adapter = new PrismaPg({
    connectionString: url.toString(),
  });

  return new PrismaClient({
    adapter,
    log: ['error'],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// Graceful error handling
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
  
  // Prisma handles reconnection automatically
  // prisma.$on('error', (err) => {
  //   console.warn('[Prisma] Connection error:', err);
  // });
}

// Test connection on startup (dev only)
if (process.env.NODE_ENV !== 'production') {
   setTimeout(async () => {
     try {
       await prisma.$connect();
       console.log('[Prisma] Connected to database');
     } catch (error: unknown) {
       const err = error instanceof Error ? error : new Error(String(error));
       console.warn('[Prisma] Initial connection failed, will retry on first query:', err.message);
     }
   }, 1000);
}

export default prisma;
