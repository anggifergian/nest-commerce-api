import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaService } from '../db/prisma.service';
import { TransactionManager } from '../db/transaction-manager';
import { PrismaTransactionManager } from '../db/prisma-transaction-manager';

@Global()
@Module({
    imports: [ConfigModule.forRoot({ isGlobal: true })],
    providers: [
        PrismaService,
        {
            provide: TransactionManager,
            useClass: PrismaTransactionManager,
        },
    ],
    exports: [PrismaService, TransactionManager],
})
export class CommonModule {}
