import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { Injectable, NotFoundException } from '@nestjs/common';
import { AddProductOptionDto } from './dto/add-product-option.dto';

type AddProductOptionInput = AddProductOptionDto & { productId: string };

@Injectable()
export class AddProductOptionCommand implements IUseCase<any, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: AddProductOptionInput): Promise<any> {
        const { productId, ...props } = input;

        const product = await this.productRepo.findById(productId);
        if (!product) {
            throw new NotFoundException(`Product ${productId} not found`);
        }

        const option = product.addOption(props);
        await this.productRepo.saveOption(productId, option);

        return { ...input };
    }
}
