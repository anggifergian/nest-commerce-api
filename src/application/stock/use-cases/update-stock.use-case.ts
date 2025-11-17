import { BadRequestException, Injectable } from '@nestjs/common';

import { UpdateStockDto } from '@application/stock/dto/update-stock.dto';
import { StockMovementDtoFactory } from '@application/stock-movement/factories/stock-movement.factory';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';

import { StockUpdateStrategyFactory } from '@application/stock/factories/stock-update-strategy.factory';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';
import { StockRepository } from '@infrastructure/stock/stock.repository';

@Injectable()
export class UpdateStockUseCase
    implements
        IUseCase<
            UpdateStockDto & { id: string; userId: string },
            IApiResponse<any>
        >
{
    constructor(
        private prisma: PrismaService,
        private stockRepo: StockRepository,
        private stockMovementRepo: StockMovementRepository,
        private stockMovementFactory: StockMovementDtoFactory,
        private stockStrategyFactory: StockUpdateStrategyFactory,
    ) {}

    async execute(data: UpdateStockDto & { id: string; userId: string }) {
        return this.prisma.$transaction(async (tx) => {
            const stock = await this.stockRepo.findById(data.id, tx);
            if (!stock) throw new BadRequestException('Stock not found.');

            const payload = this.stockMovementFactory.createPayload({
                productVariantId: stock.productVariantId,
                warehouseId: stock.warehouseId,
                quantity: data.quantity,
                referenceId: data.referenceId,
                referenceType: data.referenceType,
                notes: data.notes ?? '',
                performedBy: data.userId,
            });

            const strategy = this.stockStrategyFactory.getStrategy(data.type);
            await strategy.execute(tx, stock, payload.quantity);

            await this.stockMovementRepo.record(data.type, payload);

            return {
                data: { stock: stock.id },
            };
        });
    }
}
