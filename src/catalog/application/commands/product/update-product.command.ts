import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { UpdateProductDto } from './dto/update-product.dto';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';

@Injectable()
export class UpdateProductCommand implements IUseCase<UpdateProductDto & { id: string }, any> {
    constructor(
        private productRepo: ProductRepository,
        private categoryRepo: CategoryRepository,
    ) {}

    async execute(input: UpdateProductDto & { id: string }): Promise<any> {
        const product = await this.productRepo.findById(input.id);
        if (!product) {
            throw new Error('product not found');
        }

        // console.log('debugg,before', JSON.parse(JSON.stringify(product)));

        if (input.categoryId) {
            const category = await this.categoryRepo.findById(input.categoryId);
            if (!category) {
                throw new Error('category not found');
            }

            product.changeCategory(input.categoryId);
        }

        if (input.name) {
            product.changeName(input.name);
        }

        if (input.description) {
            product.changeDescription(input.description);
        }

        // console.log('debugg,after', JSON.parse(JSON.stringify(product)));

        const updated = await this.productRepo.update(product);

        return { id: updated.id };
    }
}
