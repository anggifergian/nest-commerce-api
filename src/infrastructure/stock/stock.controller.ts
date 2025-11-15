import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Query,
} from '@nestjs/common';

import { BulkStockQueue } from '../bulk-stock/bulk-stock.queue';

import { BulkStockUpdateDto } from '@application/bulk/dto/bulk-update-stock.dto';
import { CreateStockDto } from '@application/stock/dto/create-stock.dto';
import { QueryStockDto } from '@application/stock/dto/query-stock.dto';
import { UpdateStockDto } from '@application/stock/dto/update-stock.dto';

import { CreateStockUseCase } from '@application/stock/use-cases/create-stock.use-case';
import { GetLazyStockUseCase } from '@application/stock/use-cases/get-lazy-stock.use-case';
import { UpdateStockUseCase } from '@application/stock/use-cases/update-stock.use-case';

@Controller('stocks')
export class StockController {
    constructor(
        private stockBulkQueue: BulkStockQueue,
        private getLazyStockUseCase: GetLazyStockUseCase,
        private createStockUseCase: CreateStockUseCase,
        private updateStockUseCase: UpdateStockUseCase,
    ) {}

    @Get()
    getAll(@Query() query: QueryStockDto) {
        return this.getLazyStockUseCase.execute(query);
    }

    @Post()
    createStock(@Body() body: CreateStockDto) {
        return this.createStockUseCase.execute(body);
    }

    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() body: UpdateStockDto,
    ) {
        return this.updateStockUseCase.execute({ ...body, id });
    }

    @Post('batch-update')
    async batchUpdate(@Body() body: BulkStockUpdateDto) {
        const warehouseId = 'b420ac0b-592c-470d-9893-c9cef099b73e';
        const userId = '33add553-e0cc-441e-9320-1de69bc32258';

        await this.stockBulkQueue.enqueueBulkUpdate(userId, warehouseId, body);

        return { message: 'success' };
    }
}
