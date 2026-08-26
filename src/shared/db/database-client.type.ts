import { PrismaClient, Prisma } from 'generated/prisma/client';

export type DatabaseClient = PrismaClient | Prisma.TransactionClient;
