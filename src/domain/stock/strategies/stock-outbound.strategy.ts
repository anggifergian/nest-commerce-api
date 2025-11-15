import { BadRequestException } from '@nestjs/common';
import { Prisma, Stock } from 'generated/prisma/client';
import { IStockUpdateStrategy } from '../interfaces/stock-update-strategy.type';

export class StockOutboundStrategy implements IStockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        inputQuantity: number,
    ): Promise<void> {
        if (inputQuantity > stock.reservedQuantity)
            throw new BadRequestException('Not enough reserved stock.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                reservedQuantity: { decrement: inputQuantity },
            },
        });
    }

    // execute(
    //     current: { available: number; reserved: number },
    //     movementQty: number,
    // ): { available: number; reserved: number } {
    //     if (current.reserved < movementQty) {
    //         throw new BadRequestException('Not enough reserved stock.');
    //     }
    //     return {
    //         available: current.available,
    //         reserved: Math.max(current.reserved - movementQty, 0),
    //     };
    // }
}
