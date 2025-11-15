import { BadRequestException } from '@nestjs/common';
import { Prisma, Stock } from 'generated/prisma/client';
import { IStockUpdateStrategy } from '../interfaces/stock-update-strategy.type';

// Note: strategies DO NOT call the database, they update a Stock domain model, NOT Prisma records.
export class StockReturnStrategy implements IStockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        inputQuantity: number,
    ): Promise<void> {
        if (inputQuantity <= 0)
            throw new BadRequestException('Invalid quantity.');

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
    //     if (movementQty <= 0)
    //         throw new BadRequestException('Invalid quantity.');
    //     return {
    //         available: current.available + movementQty,
    //         reserved: current.reserved,
    //     };
    // }
}
