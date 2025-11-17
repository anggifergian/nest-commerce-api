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

import { QueryProductDto } from '@application/product/dto/query-product.dto';
import { CreateProductDto } from '@application/product/dto/create-product.dto';
import { UpdateProductDto } from '@application/product/dto/update-product.dto';

import { GetLazyProductUseCase } from '@application/product/use-cases/get-lazy-product.use-case';
import { CreateProductUseCase } from '@application/product/use-cases/create-product.use-case';
import { UpdateProductUseCase } from '@application/product/use-cases/update-product.use-case';

@UseGuards(PassportJwtGuard)
@Controller('products')
export class ProductController {
    constructor(
        private getLazyProductUseCase: GetLazyProductUseCase,
        private createProductUseCase: CreateProductUseCase,
        private updateProductUseCase: UpdateProductUseCase,
    ) {}

    @Get()
    findAll(@Query() query: QueryProductDto) {
        return this.getLazyProductUseCase.execute(query);
    }

    @Post()
    create(@Body() body: CreateProductDto) {
        return this.createProductUseCase.execute(body);
    }

    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() body: UpdateProductDto,
    ) {
        return this.updateProductUseCase.execute({ ...body, id });
    }
}
