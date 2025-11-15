import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import { StockMovementDtoFactory } from '@application/stock-movement/factories/stock-movement.factory';
import { StockUpdateStrategyFactory } from '@application/stock/factories/stock-update-strategy.factory';
import { BulkUpdateResponse } from '@customTypes/common/bulk-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { StockBulkUpdatePayload } from '@customTypes/stock/stock-bulk.type';
import {
    MovementReferenceType,
    MovementType,
} from '@customTypes/stock/stock.type';
import { PrismaService } from '@shared/db/prisma.service';

import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';
import { StockRepository } from '@infrastructure/stock/stock.repository';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';

@Injectable()
export class BulkUpdateStockUseCase
    implements
        IUseCase<
            StockBulkUpdatePayload & { batchId: string },
            BulkUpdateResponse
        >
{
    constructor(
        private prisma: PrismaService,
        private warehouseRepo: WarehouseRepository,
        private productVariantRepo: ProductVariantRepository,
        private stockRepo: StockRepository,
        private stockMovementRepo: StockMovementRepository,
        private stockMovementFactory: StockMovementDtoFactory,
        private stockStrategyFactory: StockUpdateStrategyFactory,
    ) {}

    private async validateStockCreation(
        productVariantId: string,
        warehouseId: string,
        tx: Prisma.TransactionClient,
    ) {
        const [variant, warehouse, stock] = await Promise.all([
            this.productVariantRepo.findById(productVariantId, tx),
            this.warehouseRepo.findById(warehouseId, tx),
            this.stockRepo.findByProductVariantAndWarehouse(
                productVariantId,
                warehouseId,
                tx,
            ),
        ]);

        if (!variant) throw new NotFoundException('Product variant not found.');
        if (!warehouse) throw new NotFoundException('Warehouse not found.');
        if (!stock) throw new NotFoundException('Stock not found.');

        return stock;
    }

    async execute(
        input: StockBulkUpdatePayload & { batchId: string },
    ): Promise<BulkUpdateResponse> {
        return this.prisma.$transaction(async (tx) => {
            const { updates, warehouseId, userId } = input;
            const movementType = MovementType.IN;

            await Promise.all(
                updates.map(async (item) => {
                    const stock = await this.validateStockCreation(
                        item.productVariantId,
                        warehouseId,
                        tx,
                    );

                    const payload = this.stockMovementFactory.createPayload({
                        productVariantId: item.productVariantId,
                        quantity: item.quantity,
                        notes: item.notes,
                        warehouseId,
                        performedBy: userId,
                        referenceId: input.batchId,
                        referenceType: MovementReferenceType.PURCHASE,
                    });

                    const strategy =
                        this.stockStrategyFactory.getStrategy(movementType);
                    await strategy.execute(tx, stock, payload.quantity);

                    await this.stockMovementRepo.record(
                        movementType,
                        payload,
                        tx,
                    );
                }),
            );

            return {
                message: 'Batch update stock successfully',
                batchId: input.batchId,
                totalProcessed: updates.length,
            };
        });
    }
}
