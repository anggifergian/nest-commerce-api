import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GetProductOptionsQuery implements IUseCase<any, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(productId: string): Promise<any> {
        const options = await this.productRepo.findOptionsByProductId(productId);
        if (!options) {
            throw new NotFoundException(`Product ${productId} not found`);
        }

        return options.map((option) => ({
            id: option.id,
            code: option.getCode(),
            name: option.getName(),
            values: option.getValues().map((value) => ({ id: value.id, value: value.getValue() })),
        }));
    }
}
