import { Module } from '@nestjs/common';

import { WarehouseController } from './warehouse.controller';
import { WarehouseRepository } from './warehouse.repository';

import { OrderRepository } from '@infrastructure/order/order.repository';

import { CreateWarehouseUseCase } from '@application/warehouse/use-cases/create-warehouse.use-case';
import { GetLazyWarehouseUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse.use-case';

import { GetLazyOrderUseCase } from '@application/order/use-cases/get-lazy-order.use-case';
import { WarehouseEventSubscriber } from '@application/event/subscribers/warehouse-event.subscriber';
import { WarehouseEventRepository } from './warehouse-event.repository';

@Module({
    providers: [
        OrderRepository,
        WarehouseRepository,
        WarehouseEventRepository,

        CreateWarehouseUseCase,
        GetLazyWarehouseUseCase,
        GetLazyOrderUseCase,

        WarehouseEventSubscriber,
    ],
    controllers: [WarehouseController],
})
export class WarehouseModule {}
