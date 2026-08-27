import { Injectable, NotFoundException } from '@nestjs/common';
import { Decimal } from 'decimal.js/decimal';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductEntity } from '@catalog/domain/entities/product.entity';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';

@Injectable()
export class CreateProductCommand implements IUseCase<CreateProductDto, any> {
    constructor(
        private productRepo: ProductRepository,
        private categoryRepo: CategoryRepository,
    ) {}

    async execute(input: CreateProductDto): Promise<any> {
        const category = await this.categoryRepo.findById(input.categoryId);
        if (!category) {
            throw new NotFoundException('Category not found');
        }

        const product = ProductEntity.create({
            categoryId: input.categoryId,
            name: input.name,
            description: input.description,
        });

        if (input.options?.length) {
            product.configureOptions(input.options);
        }

        if (input.variants?.length) {
            product.configureVariants(
                input.variants.map((v) => ({
                    ...v,
                    price: new Decimal(v.price),
                })),
            );
        }

        await this.productRepo.createFull(product);

        return { productId: product.id };
    }
}
