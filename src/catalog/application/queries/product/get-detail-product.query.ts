import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductDetail, ProductQueryRepository } from '@catalog/domain/repositories/product-query.repository';

@Injectable()
export class GetDetailProductQuery implements IUseCase<{ id: string }, ProductDetail> {
    constructor(private productQueryRepo: ProductQueryRepository) {}

    async execute(input: { id: string }): Promise<ProductDetail> {
        const product = await this.productQueryRepo.findById(input.id);
        if (!product) throw new NotFoundException('Product not found.');
        return product;
    }
}
