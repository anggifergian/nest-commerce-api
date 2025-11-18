import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';

import { QueryProductVariantDto } from '@application/product-variant/dto/query-product-variant.dto';
import { CreateProductVariantDto } from '@application/product-variant/dto/create-product-variant.dto';
import { UpdateProductVariantDto } from '@application/product-variant/dto/update-product-variant.dto';
import { QueryDetailStockMovementDto } from '@application/stock-movement/dto/query-detail-stock-movement.dto';

import { GetLazyProductVariantUseCase } from '@application/product-variant/use-cases/get-lazy-product-variant.use-case';
import { CreateProductVariantUseCase } from '@application/product-variant/use-cases/create-product-variant.use-case';
import { UpdateProductVariantUseCase } from '@application/product-variant/use-cases/update-product-variant.use-case';
import { GetStockMovementByProductVariantUseCase } from '@application/stock-movement/use-cases/get-lazy-stock-movement-by-product-variant.use-case';

@UseGuards(PassportJwtGuard)
@Controller('variants')
export class ProductVariantController {
    constructor(
        private getLazyProductVariantUseCase: GetLazyProductVariantUseCase,
        private createProductVariantUseCase: CreateProductVariantUseCase,
        private updateProductVariantUseCase: UpdateProductVariantUseCase,
        private getStockMovementUseCase: GetStockMovementByProductVariantUseCase,
    ) {}

    @Get()
    findAll(@Query() query: QueryProductVariantDto) {
        return this.getLazyProductVariantUseCase.execute(query);
    }

    @Post()
    create(@Body() body: CreateProductVariantDto) {
        return this.createProductVariantUseCase.execute(body);
    }

    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() body: UpdateProductVariantDto,
    ) {
        return this.updateProductVariantUseCase.execute({ ...body, id });
    }

    @Get(':id/stock-movements')
    getStockMovements(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Query() query: QueryDetailStockMovementDto,
    ) {
        return this.getStockMovementUseCase.execute({ ...query, id });
    }
}
