import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { Injectable, NotFoundException } from '@nestjs/common';
import { BulkAddProductOptionsDto } from './dto/bulk-add-product-options.dto';

type BulkAddProductOptionsInput = BulkAddProductOptionsDto & {
    productId: string;
};

@Injectable()
export class BulkAddProductOptionsCommand implements IUseCase<any, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: BulkAddProductOptionsInput): Promise<any> {
        const { productId, options } = input;

        const product = await this.productRepo.findById(productId);
        if (!product) {
            throw new NotFoundException(`Product ${productId} not found`);
        }

        const newOptions = options.map((opt) => product.addOption(opt));
        await this.productRepo.saveOptions(productId, newOptions);

        return newOptions.map((opt) => ({
            id: opt.id,
            code: opt.getCode(),
            name: opt.getName(),
            values: opt.getValues().map((v) => ({ id: v.id, value: v.getValue() })),
        }));
    }
}
