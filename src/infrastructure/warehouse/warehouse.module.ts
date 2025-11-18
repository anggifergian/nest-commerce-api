import { Module } from '@nestjs/common';

import { WarehouseController } from './warehouse.controller';
import { WarehouseRepository } from './warehouse.repository';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';

import { CreateWarehouseUseCase } from '@application/warehouse/use-cases/create-warehouse.use-case';
import { GetLazyWarehouseUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse.use-case';
import { GetStockMovementByWarehouseUseCase } from '@application/stock-movement/use-cases/get-lazy-stock-movement-by-warehouse.use-case';

@Module({
    providers: [
        WarehouseRepository,
        StockMovementRepository,

        CreateWarehouseUseCase,
        GetLazyWarehouseUseCase,
        GetStockMovementByWarehouseUseCase,
    ],
    controllers: [WarehouseController],
})
export class WarehouseModule {}
