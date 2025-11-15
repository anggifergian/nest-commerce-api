import { BadRequestException } from '@nestjs/common';
import { Prisma, Stock } from 'generated/prisma/client';
import { IStockUpdateStrategy } from '../interfaces/stock-update-strategy.type';

export class StockAdjustmentStrategy implements IStockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        inputQuantity: number,
    ): Promise<void> {
        const newAvailable = stock.availableQuantity + inputQuantity;
        if (newAvailable < 0)
            throw new BadRequestException('Stock cannot be negative');

        await tx.stock.update({
            where: { id: stock.id },
            data: {
                availableQuantity: { increment: inputQuantity },
            },
        });
    }

    // execute(
    //     current: { available: number; reserved: number },
    //     movementQty: number,
    // ): { available: number; reserved: number } {
    //     const newAvailable = current.available + movementQty;
    //     if (newAvailable < 0)
    //         throw new BadRequestException('Stock cannot be negative');
    //     return {
    //         available: newAvailable,
    //         reserved: current.reserved,
    //     };
    // }
}
