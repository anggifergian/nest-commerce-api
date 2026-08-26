import { Injectable } from '@nestjs/common';

import { DatabaseClient } from './database-client.type';
import { TransactionManager } from './transaction-manager';
import { PrismaService } from './prisma.service';

@Injectable()
export class PrismaTransactionManager extends TransactionManager {
    constructor(private readonly prisma: PrismaService) {
        super();
    }

    run<T>(fn: (db: DatabaseClient) => Promise<T>): Promise<T> {
        return this.prisma.$transaction(fn);
    }
}
