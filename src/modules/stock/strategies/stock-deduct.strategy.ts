import { BadRequestException, Injectable } from '@nestjs/common';

import { StockUpdateStrategy } from './base-movement.strategy';
import { CreateStockMovementDto } from '../../stock-movement/dto/create-stock-movement.dto';
import { Stock, Prisma } from 'generated/prisma/client';

@Injectable()
export class StockDeductStrategy implements StockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void> {
        if (stock.reservedQuantity < payload.quantity)
            throw new BadRequestException('Not enough reserved stock.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                reservedQuantity: Math.max(
                    stock.reservedQuantity - payload.quantity,
                    0,
                ),
                // not decrease availableQuantity again, because that was already reduced during reservation.
            },
        });
    }
}
