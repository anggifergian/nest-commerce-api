import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    Query,
    UseGuards,
    ParseUUIDPipe,
} from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';

import { QueryWarehouseDto } from '@application/warehouse/dto/query-warehouse.dto';
import { CreateWarehouseDto } from '@application/warehouse/dto/create-warehouse.dto';
import { QueryDetailStockMovementDto } from '@application/stock-movement/dto/query-detail-stock-movement.dto';

import { CreateWarehouseUseCase } from '@application/warehouse/use-cases/create-warehouse.use-case';
import { GetLazyWarehouseUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse.use-case';
import { GetStockMovementByWarehouseUseCase } from '@application/stock-movement/use-cases/get-lazy-stock-movement-by-warehouse.use-case';

@UseGuards(PassportJwtGuard)
@Controller('warehouses')
export class WarehouseController {
    constructor(
        private createWarehouseUseCase: CreateWarehouseUseCase,
        private getLazyWarehouseUseCase: GetLazyWarehouseUseCase,
        private getStockMovementByWarehouseUseCase: GetStockMovementByWarehouseUseCase,
    ) {}

    @Get()
    getAll(@Query() query: QueryWarehouseDto) {
        return this.getLazyWarehouseUseCase.execute(query);
    }

    @Post()
    createNew(@Body() body: CreateWarehouseDto) {
        return this.createWarehouseUseCase.execute(body);
    }

    @Get(':id/stock-movements')
    getStockMovements(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Query() query: QueryDetailStockMovementDto,
    ) {
        return this.getStockMovementByWarehouseUseCase.execute({
            ...query,
            id,
        });
    }
}
