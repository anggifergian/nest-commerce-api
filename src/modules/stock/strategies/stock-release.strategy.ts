import { BadRequestException, Injectable } from '@nestjs/common';

import { StockUpdateStrategy } from './base-movement.strategy';
import { CreateStockMovementDto } from '../../stock-movement/dto/create-stock-movement.dto';
import { Stock, Prisma } from 'generated/prisma/client';

@Injectable()
export class StockReleaseStrategy implements StockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void> {
        if (stock.reservedQuantity < payload.quantity)
            throw new BadRequestException('Insufficient reserved stock.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                reservedQuantity: Math.max(
                    stock.reservedQuantity - payload.quantity,
                    0,
                ),
                availableQuantity: stock.availableQuantity + payload.quantity,
            },
        });
    }
}
