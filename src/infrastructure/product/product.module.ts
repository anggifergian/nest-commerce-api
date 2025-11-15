import { Module } from '@nestjs/common';

import { ProductController } from './product.controller';
import { ProductRepository } from './product.repository';

import { GetLazyProductUseCase } from '@application/product/use-cases/get-lazy-product.use-case';
import { CreateProductUseCase } from '@application/product/use-cases/create-product.use-case';
import { UpdateProductUseCase } from '@application/product/use-cases/update-product.use-case';

@Module({
    providers: [
        ProductRepository,

        GetLazyProductUseCase,
        CreateProductUseCase,
        UpdateProductUseCase,
    ],
    controllers: [ProductController],
})
export class ProductModule {}
