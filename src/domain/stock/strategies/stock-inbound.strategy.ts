import { Prisma, Stock } from 'generated/prisma/client';
import { IStockUpdateStrategy } from '../interfaces/stock-update-strategy.type';

export class StockInboundStrategy implements IStockUpdateStrategy {
    async execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        inputQuantity: number,
    ): Promise<void> {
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
    //     return {
    //         available: current.available + movementQty,
    //         reserved: current.reserved,
    //     };
    // }
}
