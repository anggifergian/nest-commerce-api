import 'dotenv/config';
import { env } from 'prisma/config';
import { PrismaClient } from '../generated/prisma/client';
import DevelopmentSeed from './seeds/development.seed';

const prisma = new PrismaClient({ datasourceUrl: env('DATABASE_URL') });

async function main() {
    // Development Seeding
    await DevelopmentSeed();
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
