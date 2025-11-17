import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { StockMovementDtoFactory } from '@application/stock-movement/factories/stock-movement.factory';
import {
    MovementReferenceType,
    MovementType,
} from '@customTypes/stock/stock.type';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateStockDto } from '../dto/create-stock.dto';

import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';
import { StockRepository } from '@infrastructure/stock/stock.repository';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';
import { IApiResponse } from '@customTypes/common/api-response.interface';

@Injectable()
export class CreateStockUseCase
    implements IUseCase<CreateStockDto & { userId: string }, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService, // Use case should not know about Prisma.
        private stockRepo: StockRepository,
        private warehouseRepo: WarehouseRepository,
        private productVariantRepo: ProductVariantRepository,
        private stockMovementRepo: StockMovementRepository,
        private stockMovementFactory: StockMovementDtoFactory,
    ) {}

    execute(data: CreateStockDto & { userId: string }) {
        return this.prisma.$transaction(async (tx) => {
            const { productVariantId, warehouseId, quantity } = data;

            const [variant, warehouse] = await Promise.all([
                this.productVariantRepo.findById(productVariantId),
                this.warehouseRepo.findById(warehouseId),
            ]);

            if (!variant)
                throw new NotFoundException('Product variant not found.');
            if (!warehouse) throw new NotFoundException('Warehouse not found.');

            // Ensure no duplicate stock record
            const existing =
                await this.stockRepo.findByProductVariantAndWarehouse(
                    productVariantId,
                    warehouseId,
                );

            if (existing)
                throw new BadRequestException(
                    'Stock already exists for this product variant and warehouse.',
                );

            const stock = await this.stockRepo.create(
                {
                    productVariantId,
                    warehouseId,
                    quantity,
                },
                tx,
            );

            if (quantity > 0) {
                const payload = this.stockMovementFactory.createPayload({
                    productVariantId,
                    warehouseId,
                    quantity,
                    referenceId: data.referenceId,
                    referenceType: data.referenceId
                        ? MovementReferenceType.PURCHASE
                        : MovementReferenceType.MANUAL_ADJUSTMENT,
                    performedBy: data.userId,
                });

                await this.stockMovementRepo.record(
                    MovementType.IN,
                    payload,
                    tx,
                );

                console.log('Success record stock movement...');
            }

            return {
                message: 'Create stock success',
                data: { stock: stock.id },
            };
        });
    }
}
