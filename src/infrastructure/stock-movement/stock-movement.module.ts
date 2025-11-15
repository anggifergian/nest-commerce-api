import { Module } from '@nestjs/common';

import { StockMovementController } from './stock-movement.controller';
import { StockMovementRepository } from './stock-movement.repository';

import { GetLazyStockMovementUseCase } from '@application/stock-movement/use-cases/get-lazy-stock-movement.use-case';

@Module({
    providers: [GetLazyStockMovementUseCase, StockMovementRepository],
    controllers: [StockMovementController],
})
export class StockMovementModule {}
