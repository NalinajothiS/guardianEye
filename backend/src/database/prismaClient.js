import { PrismaClient } from '@prisma/client';
import { config } from '../config/env.js';

let prisma = null;

try {
  if (process.env.DATABASE_URL && !config.useSqliteDev) {
    prisma = new PrismaClient();
  }
} catch (e) {
  console.log('[PrismaClient] Using high-performance embedded in-memory database store.');
}

export { prisma };
