import { BadRequestException } from '@nestjs/common';
import { Prisma, Stock } from 'generated/prisma/client';
import { IStockUpdateStrategy } from '../interfaces/stock-update-strategy.type';

export class StockReleaseStrategy implements IStockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        inputQuantity: number,
    ): Promise<void> {
        if (inputQuantity > stock.reservedQuantity)
            throw new BadRequestException('Insufficient reserved stock.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                availableQuantity: { increment: inputQuantity },
                reservedQuantity: { decrement: inputQuantity },
            },
        });
    }

    // execute(
    //     current: { available: number; reserved: number },
    //     movementQty: number,
    // ): { available: number; reserved: number } {
    //     if (movementQty > current.reserved)
    //         throw new BadRequestException('Insufficient reserved stock.');
    //     return {
    //         available: current.available + movementQty,
    //         reserved: Math.max(current.reserved - movementQty, 0),
    //     };
    // }
}
