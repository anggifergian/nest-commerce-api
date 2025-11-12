import { Injectable } from '@nestjs/common';

import { StockUpdateStrategy } from './base-movement.strategy';
import { CreateStockMovementDto } from '../../stock-movement/dto/create-stock-movement.dto';
import { Stock, Prisma } from 'generated/prisma/client';

@Injectable()
export class StockInStrategy implements StockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void> {
        await tx.stock.update({
            where: { id: stock.id },
            data: {
                availableQuantity: stock.availableQuantity + payload.quantity,
            },
        });
    }
}
