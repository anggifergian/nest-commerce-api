import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { StockUpdateStrategy } from './strategies/base-movement.strategy';
import { StockReserveStrategy } from './strategies/stock-reserve.strategy';
import { StockReleaseStrategy } from './strategies/stock-release.strategy';
import { StockDeductStrategy } from './strategies/stock-deduct.strategy';
import { StockInStrategy } from './strategies/stock-in.strategy';
import { StockAdjustmentStrategy } from './strategies/stock-adjustment.strategy';
import { StockReturnStrategy } from './strategies/stock-return.strategy';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateStockMovementDto } from '../stock-movement/dto/create-stock-movement.dto';
import { Prisma } from '../../../generated/prisma/client';
import { StockMovementService } from '../stock-movement/stock-movement.service';
import { MovementReferenceType, MovementType } from '@customTypes/stock.type';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockMovementDto } from '@modules/stock-movement/dto/update-stock-movement.dto';

@Injectable()
export class StockService {
    constructor(
        private prisma: PrismaService,
        private stockMovementService: StockMovementService,

        private readonly stockReserveStrategy: StockReserveStrategy,
        private readonly stockReleaseStrategy: StockReleaseStrategy,
        private readonly stockDeductStrategy: StockDeductStrategy,
        private readonly stockInStrategy: StockInStrategy,
        private readonly stockAdjustStrategy: StockAdjustmentStrategy,
        private readonly stockReturnStrategy: StockReturnStrategy,
    ) {}

    private async validateProductVariantWarehouseAndExistingStock(
        tx: Prisma.TransactionClient,
        variantId: string,
        warehouseId: string,
    ) {
        // Validate product variant and warehouse exist
        const [variant, warehouse] = await Promise.all([
            tx.productVariant.findUnique({ where: { id: variantId } }),
            tx.warehouse.findUnique({ where: { id: warehouseId } }),
        ]);

        if (!variant) throw new NotFoundException('Product variant not found.');
        if (!warehouse) throw new NotFoundException('Warehouse not found.');

        // Ensure no duplicate stock record
        const existingStock = await tx.stock.findFirst({
            where: { productVariantId: variantId, warehouseId },
        });

        if (existingStock)
            throw new BadRequestException(
                'Stock already exists for this product variant and warehouse.',
            );
    }

    async createStockAndRecordMovement(
        tx: Prisma.TransactionClient,
        payload: CreateStockDto,
    ) {
        const {
            productVariantId,
            warehouseId,
            quantity: initialQuantity,
        } = payload;

        await this.validateProductVariantWarehouseAndExistingStock(
            tx,
            productVariantId,
            warehouseId,
        );

        // Create base stock record
        const stock = await tx.stock.create({
            data: {
                productVariantId,
                warehouseId,
                availableQuantity: initialQuantity,
                reservedQuantity: 0,
            },
        });

        // If initial quantity provided, record an IN movement
        if (initialQuantity > 0) {
            const movementPayload: CreateStockMovementDto = {
                productVariantId,
                warehouseId,
                quantity: initialQuantity,
                referenceId: payload.referenceId,
                referenceType: payload.referenceId
                    ? MovementReferenceType.PURCHASE
                    : MovementReferenceType.MANUAL_ADJUSTMENT,
            };
            await this.stockMovementService.recordMovement(
                tx,
                movementPayload,
                MovementType.IN,
            );
        }

        return stock;
    }

    createStock(payload: CreateStockDto) {
        return this.prisma.$transaction(async (tx) => {
            const result = await this.createStockAndRecordMovement(tx, payload);

            return {
                message: 'Stock created successfully',
                data: { stockId: result.id },
            };
        });
    }

    private async validateProductVariantWarehouse(
        tx: Prisma.TransactionClient,
        variantId: string,
        warehouseId: string,
    ) {
        const [variant, warehouse, stock] = await Promise.all([
            tx.productVariant.findUnique({ where: { id: variantId } }),
            tx.warehouse.findUnique({ where: { id: warehouseId } }),
            tx.stock.findFirst({
                where: { productVariantId: variantId, warehouseId },
            }),
        ]);

        if (!variant) throw new NotFoundException('Product variant not found.');
        if (!warehouse) throw new NotFoundException('Warehouse not found.');
        if (!stock) throw new NotFoundException('Stock not found.');

        return stock;
    }

    private getStockUpdateStrategy(movementType: MovementType) {
        const strategyMap: Partial<Record<MovementType, StockUpdateStrategy>> =
            {
                RESERVE: this.stockReserveStrategy,
                RELEASE: this.stockReleaseStrategy,
                IN: this.stockInStrategy,
                OUT: this.stockDeductStrategy,
                ADJUSTMENT: this.stockAdjustStrategy,
                RETURN: this.stockReturnStrategy,
            };

        const strategy = strategyMap[movementType];
        if (!strategy) throw new Error(`No strategy implemented.`);

        return strategy;
    }

    updateStock(stockId: string, payload: UpdateStockMovementDto) {
        return this.prisma.$transaction(async (tx) => {
            const stock = await tx.stock.findUnique({ where: { id: stockId } });
            if (!stock) throw new BadRequestException('Stock not found.');

            const strategy = this.getStockUpdateStrategy(payload.type);

            const dto = new CreateStockMovementDto();
            dto.productVariantId = stock.productVariantId;
            dto.warehouseId = stock.warehouseId;
            dto.quantity = payload.quantity ?? 0;
            dto.referenceId = payload.referenceId;
            dto.notes = payload.notes ?? '';
            dto.performedBy = '33add553-e0cc-441e-9320-1de69bc32258'; //must be UUID otherwise error

            await strategy.execute(tx, stock, dto);

            await this.stockMovementService.recordMovement(
                tx,
                dto,
                payload.type,
            );

            return {
                message: 'update stock successfully',
                stockId: stock.id,
                type: payload.type,
            };
        });
    }

    findAll() {
        return this.prisma.stock.findMany({
            select: {
                id: true,
                availableQuantity: true,
                reservedQuantity: true,
                warehouse: {
                    select: {
                        id: true,
                        code: true,
                        name: true,
                    },
                },
                variant: {
                    select: {
                        id: true,
                        sku: true,
                        name: true,
                        price: true,
                        weight: true,
                        totalSold: true,
                        attributes: true,
                        product: {
                            select: {
                                id: true,
                                name: true,
                                description: true,
                                category: true,
                            },
                        },
                    },
                },
                updatedAt: true,
            },
            orderBy: {
                updatedAt: 'desc',
            },
        });
    }
}
