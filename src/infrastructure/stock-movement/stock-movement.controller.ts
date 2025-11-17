import { Controller, Get, Query, UseGuards } from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';
import { QueryStockMovementDto } from '@application/stock-movement/dto/query-stock-movement.dto';
import { GetLazyStockMovementUseCase } from '@application/stock-movement/use-cases/get-lazy-stock-movement.use-case';

@UseGuards(PassportJwtGuard)
@Controller('stock-movements')
export class StockMovementController {
    constructor(
        private getLazyStockMovementUseCase: GetLazyStockMovementUseCase,
    ) {}

    @Get()
    getAll(@Query() query: QueryStockMovementDto) {
        return this.getLazyStockMovementUseCase.execute(query);
    }
}
