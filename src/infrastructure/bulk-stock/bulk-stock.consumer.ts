import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

import { BulkQueue } from '@customTypes/common/bulk-queue.type';
import { StockBulkUpdatePayload } from '@customTypes/stock/stock-bulk.type';
import { BulkUpdateStockUseCase } from '@application/bulk/use-cases/bulk-update-stock.use-case';

@Processor(BulkQueue.stockBulk)
export class BulkStockConsumer extends WorkerHost {
    constructor(
        private readonly bulkUpdateStockUseCase: BulkUpdateStockUseCase,
    ) {
        super();
    }

    async process(job: Job<StockBulkUpdatePayload>) {
        await this.bulkUpdateStockUseCase.execute({
            ...job.data,
            batchId: job.id ?? 'batch-update',
        });

        return Promise.resolve(true);
    }
}
