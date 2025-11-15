import { Module } from '@nestjs/common';

import { ProductVariantController } from './product-variant.controller';
import { ProductVariantRepository } from './product-variant.repository';

import { GetLazyProductVariantUseCase } from '@application/product-variant/use-cases/get-lazy-product-variant.use-case';
import { CreateProductVariantUseCase } from '@application/product-variant/use-cases/create-product-variant.use-case';
import { UpdateProductVariantUseCase } from '@application/product-variant/use-cases/update-product-variant.use-case';

@Module({
    providers: [
        ProductVariantRepository,

        GetLazyProductVariantUseCase,
        CreateProductVariantUseCase,
        UpdateProductVariantUseCase,
    ],
    controllers: [ProductVariantController],
})
export class ProductVariantModule {}
