import { BadRequestException, Injectable } from '@nestjs/common';

import { StockUpdateStrategy } from './base-movement.strategy';
import { CreateStockMovementDto } from '../../stock-movement/dto/create-stock-movement.dto';
import { Stock, Prisma } from 'generated/prisma/client';

@Injectable()
export class StockAdjustmentStrategy implements StockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void> {
        const newAvailable = stock.availableQuantity + payload.quantity;

        if (newAvailable < 0)
            throw new BadRequestException('Stock cannot be negative.');

        await tx.stock.update({
            where: { id: stock.id },
            data: { availableQuantity: newAvailable },
        });
    }
}
