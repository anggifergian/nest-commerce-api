import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Query,
    Request,
    UseGuards,
} from '@nestjs/common';
import { Request as ExpressReq } from 'express';

import { AuthJwtToken } from '@customTypes/auth/auth-token.type';
import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';
import { BulkStockQueue } from '../bulk-stock/bulk-stock.queue';

import { BulkStockUpdateDto } from '@application/bulk/dto/bulk-update-stock.dto';
import { CreateStockDto } from '@application/stock/dto/create-stock.dto';
import { QueryStockDto } from '@application/stock/dto/query-stock.dto';
import { UpdateStockDto } from '@application/stock/dto/update-stock.dto';

import { CreateStockUseCase } from '@application/stock/use-cases/create-stock.use-case';
import { GetLazyStockUseCase } from '@application/stock/use-cases/get-lazy-stock.use-case';
import { UpdateStockUseCase } from '@application/stock/use-cases/update-stock.use-case';

@UseGuards(PassportJwtGuard)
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
    createStock(@Request() req: ExpressReq, @Body() body: CreateStockDto) {
        const token = req.user as AuthJwtToken;
        return this.createStockUseCase.execute({
            ...body,
            userId: token.user_id,
        });
    }

    @Patch(':id')
    update(
        @Request() req: ExpressReq,
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() body: UpdateStockDto,
    ) {
        const token = req.user as AuthJwtToken;
        return this.updateStockUseCase.execute({
            ...body,
            id,
            userId: token.user_id,
        });
    }

    @Post('batch-update')
    async batchUpdate(
        @Request() req: ExpressReq,
        @Body() body: BulkStockUpdateDto,
    ) {
        const token = req.user as AuthJwtToken;
        const warehouseId = 'b420ac0b-592c-470d-9893-c9cef099b73e';

        await this.stockBulkQueue.enqueueBulkUpdate(
            token.user_id,
            warehouseId,
            body,
        );

        return { message: 'success' };
    }
}
