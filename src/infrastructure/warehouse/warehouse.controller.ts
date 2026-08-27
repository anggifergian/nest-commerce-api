import { Body, Controller, Get, Param, Post, Query, UseGuards, ParseUUIDPipe } from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';

import { QueryWarehouseDto } from '@application/warehouse/dto/query-warehouse.dto';
import { CreateWarehouseDto } from '@application/warehouse/dto/create-warehouse.dto';

import { CreateWarehouseUseCase } from '@application/warehouse/use-cases/create-warehouse.use-case';
import { GetLazyWarehouseUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse.use-case';

import { GetLazyOrderUseCase } from '@application/order/use-cases/get-lazy-order.use-case';
import { QueryOrderDto } from '@application/order/dto/query-order.dto';

@UseGuards(PassportJwtGuard)
@Controller('warehouses')
export class WarehouseController {
    constructor(
        private createWarehouseUseCase: CreateWarehouseUseCase,
        private getLazyWarehouseUseCase: GetLazyWarehouseUseCase,
        private getLazyOrderUseCase: GetLazyOrderUseCase,
    ) {}

    @Get(':id/orders')
    getOrders(@Query() query: QueryOrderDto, @Param('id', new ParseUUIDPipe()) id: string) {
        return this.getLazyOrderUseCase.execute({ ...query, warehouseId: id });
    }

    @Get()
    getAll(@Query() query: QueryWarehouseDto) {
        return this.getLazyWarehouseUseCase.execute(query);
    }

    @Post()
    createNew(@Body() body: CreateWarehouseDto) {
        return this.createWarehouseUseCase.execute(body);
    }

    acknowledgeOrder() {}
}
