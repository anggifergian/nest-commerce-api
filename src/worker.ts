import { NestFactory } from '@nestjs/core';
import { BullWorkerModule } from '@shared/modules/worker.module';

async function bootstrap() {
    await NestFactory.createApplicationContext(BullWorkerModule, {
        logger: ['log', 'error', 'warn'],
    });

    console.log('🚀 Dedicated BullMQ Worker is running...');
}

void bootstrap();
