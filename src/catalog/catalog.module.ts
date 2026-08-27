import { Module } from '@nestjs/common';

import { PrismaService } from '@shared/db/prisma.service';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';
import { GetLazyWarehouseByProductVariantUseCase } from '@application/warehouse/use-cases/get-lazy-warehouse-by-product-variant.use-case';

import { ProductRepository } from './domain/repositories/product.repository';
import { ProductQueryRepository } from './domain/repositories/product-query.repository';
import { ProductVariantRepository } from './domain/repositories/product-variant.repository';
import { CategoryRepository } from './domain/repositories/category.repository';

import { PrismaProductRepository } from './infrastructure/persistence/repositories/prisma-product.repository';
import { PrismaProductQueryRepository } from './infrastructure/query/prisma-product-query.repository';
import { PrismaProductVariantRepository } from './infrastructure/persistence/repositories/prisma-product-variant.repository';
import { PrismaCategoryRepository } from './infrastructure/persistence/repositories/prisma-category.repository';

import { CreateProductCommand } from './application/commands/product/create-product.command';
import { UpdateProductCommand } from './application/commands/product/update-product.command';
import { HardDeleteProductCommand } from './application/commands/product/hard-delete-product.command';
import { GetLazyProductQuery } from './application/queries/product/get-lazy-product.query';
import { GetDetailProductQuery } from './application/queries/product/get-detail-product.query';

import { CreateCategoryCommand } from './application/commands/category/create-category.command';
import { UpdateCategoryCommand } from './application/commands/category/update-category.command';
import { DeleteCategoryCommand } from './application/commands/category/delete-category.command';
import { GetLazyCategoryQuery } from './application/queries/category/get-lazy-category.query';
import { GetDetailCategoryQuery } from './application/queries/category/get-detail-category.query';
import { GetCategoryBySlugQuery } from './application/queries/category/get-category-by-slug.query';

import { CreateVariantCommand } from './application/commands/variant/create-variant.command';
import { UpdateVariantCommand } from './application/commands/variant/update-variant.command';
import { GetLazyVariantQuery } from './application/queries/variant/get-lazy-variant.query';
import { GetDetailVariantQuery } from './application/queries/variant/get-detail-variant.query';

import { ProductHandler } from './presentation/public/product.handler';
import { CategoryHandler } from './presentation/public/category.handler';
import { ProductVariantHandler } from './presentation/public/product-variant.handler';

import { AddProductOptionCommand } from './application/commands/product/add-product-option.command';
import { GetProductOptionsQuery } from './application/queries/product/get-product-options.query';
import { RenameProductOptionCommand } from './application/commands/product/rename-product-option.command';
import { RenameOptionValueCommand } from './application/commands/product/rename-option-value.command';
import { BulkAddProductOptionsCommand } from './application/commands/product/bulk-add-product-options.command';
import { AddProductVariantCommand } from './application/commands/product/add-product-variant.command';

@Module({
    providers: [
        {
            provide: ProductRepository,
            useFactory: (prisma: PrismaService) => new PrismaProductRepository(prisma),
            inject: [PrismaService],
        },
        {
            provide: ProductQueryRepository,
            useClass: PrismaProductQueryRepository,
        },
        {
            provide: ProductVariantRepository,
            useFactory: (prisma: PrismaService) => new PrismaProductVariantRepository(prisma),
            inject: [PrismaService],
        },
        {
            provide: CategoryRepository,
            useFactory: (prisma: PrismaService) => new PrismaCategoryRepository(prisma),
            inject: [PrismaService],
        },

        WarehouseRepository,

        CreateProductCommand,
        UpdateProductCommand,
        HardDeleteProductCommand,
        AddProductOptionCommand,
        GetProductOptionsQuery,
        RenameProductOptionCommand,
        RenameOptionValueCommand,
        BulkAddProductOptionsCommand,
        AddProductVariantCommand,

        GetLazyProductQuery,
        GetDetailProductQuery,

        CreateCategoryCommand,
        UpdateCategoryCommand,
        DeleteCategoryCommand,
        GetLazyCategoryQuery,
        GetDetailCategoryQuery,
        GetCategoryBySlugQuery,

        CreateVariantCommand,
        UpdateVariantCommand,
        GetLazyVariantQuery,
        GetDetailVariantQuery,

        GetLazyWarehouseByProductVariantUseCase,
    ],
    controllers: [ProductHandler, CategoryHandler, ProductVariantHandler],
    exports: [ProductVariantRepository],
})
export class CatalogModule {}
