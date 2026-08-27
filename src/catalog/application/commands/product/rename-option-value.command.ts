import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { Injectable, NotFoundException } from '@nestjs/common';
import { RenameOptionValueDto } from './dto/rename-option-value.dto';

type RenameOptionValueInput = RenameOptionValueDto & {
    optionId: string;
    valueId: string;
};

@Injectable()
export class RenameOptionValueCommand implements IUseCase<any, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: RenameOptionValueInput): Promise<any> {
        const { optionId, valueId, value } = input;

        const optionValue = await this.productRepo.findOptionValueById(optionId, valueId);
        if (!optionValue) {
            throw new NotFoundException(`Option value ${valueId} not found`);
        }

        optionValue.rename(value);
        await this.productRepo.updateOptionValue(optionValue);

        return { id: optionValue.id, value: optionValue.getValue() };
    }
}
