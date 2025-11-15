import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { v4 as uuidv4 } from 'uuid';

import { BulkQueue } from '@customTypes/common/bulk-queue.type';
import { BulkStockUpdateDto } from '@application/bulk/dto/bulk-update-stock.dto';
import { StockBulkUpdatePayload } from '@customTypes/stock/stock-bulk.type';

@Injectable()
export class BulkStockQueue {
    constructor(
        @InjectQueue(BulkQueue.stockBulk)
        private readonly stockBulkQueue: Queue,
    ) {}

    async enqueueBulkUpdate(
        userId: string,
        warehouseId: string,
        dto: BulkStockUpdateDto,
    ) {
        const jobData: StockBulkUpdatePayload = {
            userId,
            warehouseId,
            updates: dto.updates,
        };

        await this.stockBulkQueue.add('batch-update', jobData, {
            attempts: 4,
            removeOnComplete: true,
            removeOnFail: false,
            jobId: `batch-${uuidv4()}`,
        });
    }
}
