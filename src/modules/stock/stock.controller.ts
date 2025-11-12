import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { UpdateStockMovementDto } from '@modules/stock-movement/dto/update-stock-movement.dto';

@Controller('stocks')
export class StockController {
    constructor(private stockService: StockService) {}

    @Post('/')
    createStock(@Body() body: CreateStockDto) {
        return this.stockService.createStock(body);
    }

    @Get('/')
    getAll() {
        return this.stockService.findAll();
    }

    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) uuid: string,
        @Body() body: UpdateStockMovementDto,
    ) {
        return this.stockService.updateStock(uuid, body);
    }
}
