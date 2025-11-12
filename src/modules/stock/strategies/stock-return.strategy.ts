import { BadRequestException, Injectable } from '@nestjs/common';

import { StockUpdateStrategy } from './base-movement.strategy';
import { CreateStockMovementDto } from '../../stock-movement/dto/create-stock-movement.dto';
import { Stock, Prisma } from 'generated/prisma/client';

@Injectable()
export class StockReturnStrategy implements StockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void> {
        if (payload.quantity <= 0)
            throw new BadRequestException('Invalid quantity.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                availableQuantity: stock.availableQuantity + payload.quantity,
            },
        });
    }
}
