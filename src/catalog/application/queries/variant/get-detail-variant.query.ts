import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';
import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';

@Injectable()
export class GetDetailVariantQuery implements IUseCase<{ id: string }, ProductVariant> {
    constructor(private productVariantRepo: ProductVariantRepository) {}

    async execute(input: { id: string }): Promise<ProductVariant> {
        const result = await this.productVariantRepo.findById(input.id);
        if (!result) throw new NotFoundException();
        return result;
    }
}
