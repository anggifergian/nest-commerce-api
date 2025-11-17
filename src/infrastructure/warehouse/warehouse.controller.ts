import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';

import { QueryWarehouseDto } from '@application/warehouse/dto/query-warehouse.dto';
import { CreateWarehouseDto } from '@application/warehouse/dto/create-warehouse.dto';

import { CreateWarehouseUseCase } from '@application/warehouse/use-cases/create-warehouse.use-case';
import { GetLazyWarehouseUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse.use-case';

@UseGuards(PassportJwtGuard)
@Controller('warehouses')
export class WarehouseController {
    constructor(
        private createWarehouseUseCase: CreateWarehouseUseCase,
        private getLazyWarehouseUseCase: GetLazyWarehouseUseCase,
    ) {}

    @Get()
    getAll(@Query() query: QueryWarehouseDto) {
        return this.getLazyWarehouseUseCase.execute(query);
    }

    @Post()
    createNew(@Body() body: CreateWarehouseDto) {
        return this.createWarehouseUseCase.execute(body);
    }
}
