import { Controller, Get, Query } from '@nestjs/common';
import { StockMovementService } from './stock-movement.service';
import { QueryStockMovementDto } from './dto/query-stock-movement.dto';

@Controller('stock-movements')
export class StockMovementController {
    constructor(private stockMovementService: StockMovementService) {}

    @Get()
    getAll(@Query() query: QueryStockMovementDto) {
        return this.stockMovementService.findAll(query);
    }
}
