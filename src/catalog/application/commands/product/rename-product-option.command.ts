import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { Injectable, NotFoundException } from '@nestjs/common';
import { RenameProductOptionDto } from './dto/rename-product-option.dto';

type RenameProductOptionInput = RenameProductOptionDto & {
    productId: string;
    optionId: string;
};

@Injectable()
export class RenameProductOptionCommand implements IUseCase<any, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: RenameProductOptionInput): Promise<any> {
        const { productId, optionId, name } = input;

        const option = await this.productRepo.findOptionById(productId, optionId);
        if (!option) {
            throw new NotFoundException(`Option ${optionId} not found`);
        }

        option.changeName(name);
        await this.productRepo.updateOption(option);

        return { id: option.id, name: option.getName() };
    }
}
