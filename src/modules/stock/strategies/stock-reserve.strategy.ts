import { BadRequestException, Injectable } from '@nestjs/common';

import { StockUpdateStrategy } from './base-movement.strategy';
import { CreateStockMovementDto } from '../../stock-movement/dto/create-stock-movement.dto';
import { Stock, Prisma } from 'generated/prisma/client';

@Injectable()
export class StockReserveStrategy implements StockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void> {
        if (stock.availableQuantity < payload.quantity)
            throw new BadRequestException('Insufficient available stock.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                reservedQuantity: stock.reservedQuantity + payload.quantity,
                availableQuantity: stock.availableQuantity - payload.quantity,
            },
        });
    }
}
