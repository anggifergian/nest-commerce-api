import { Module } from '@nestjs/common';

import { WarehouseController } from './warehouse.controller';
import { WarehouseRepository } from './warehouse.repository';

import { CreateWarehouseUseCase } from '@application/warehouse/use-cases/create-warehouse.use-case';
import { GetLazyWarehouseUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse.use-case';

@Module({
    providers: [
        WarehouseRepository,

        CreateWarehouseUseCase,
        GetLazyWarehouseUseCase,
    ],
    controllers: [WarehouseController],
})
export class WarehouseModule {}
