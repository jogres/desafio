import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prismaInstance: PrismaClient;

try {
  prismaInstance =
    globalForPrisma.prisma ??
    new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    });

  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prismaInstance;
  }
} catch (error: any) {
  if (error.message?.includes('did not initialize yet')) {
    console.error(
      'Prisma Client não foi inicializado. Execute "npm run db:generate" ou "prisma generate" antes de iniciar o servidor.'
    );
    throw new Error(
      'Prisma Client não foi inicializado. Execute "npm run db:generate" antes de iniciar o servidor.'
    );
  }
  throw error;
}

export const prisma = prismaInstance;
export default prisma;
