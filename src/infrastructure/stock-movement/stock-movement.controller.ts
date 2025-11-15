import { Controller, Get, Query } from '@nestjs/common';

import { QueryStockMovementDto } from '@application/stock-movement/dto/query-stock-movement.dto';
import { GetLazyStockMovementUseCase } from '@application/stock-movement/use-cases/get-lazy-stock-movement.use-case';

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
