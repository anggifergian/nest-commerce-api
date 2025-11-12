import { CreateStockMovementDto } from '@modules/stock-movement/dto/create-stock-movement.dto';
import { Prisma, Stock } from 'generated/prisma/client';

export interface StockUpdateStrategy {
    execute(
        tx: Prisma.TransactionClient,
        stock: Stock,
        payload: CreateStockMovementDto,
    ): Promise<void>;
}
