import { Prisma, Stock } from 'generated/prisma/client';

export interface IStockUpdateStrategy {
    execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        inputQuantity: number,
    ): Promise<void>;
}
