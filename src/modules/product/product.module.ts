import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { ProductVariantService } from './product-variant.service';
import { ProductVariantController } from './product-variant.controller';

@Module({
    providers: [ProductService, ProductVariantService],
    controllers: [ProductController, ProductVariantController],
})
export class ProductModule {}
