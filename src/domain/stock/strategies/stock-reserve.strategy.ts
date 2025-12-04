import { BadRequestException } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { IStockUpdateStrategy } from '../interfaces/stock-update-strategy.type';

export class StockReserveStrategy implements IStockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: { id: string; availableQuantity: number },
        inputQuantity: number,
    ): Promise<void> {
        if (inputQuantity > stock.availableQuantity)
            throw new BadRequestException('Insufficient available stock.');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                availableQuantity: { decrement: inputQuantity },
                reservedQuantity: { increment: inputQuantity },
            },
        });
    }

    // execute() {
    //     if (movementQty > current.available)
    //         throw new BadRequestException('Insufficient available stock.');
    //     return {
    //         available: current.available - movementQty,
    //         reserved: current.reserved + movementQty,
    //     };
    // }
}
