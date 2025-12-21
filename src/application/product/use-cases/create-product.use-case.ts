import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { CreateProductDto } from '../dto/create-product.dto';
import { ProductRepository } from '@infrastructure/product/product.repository';

@Injectable()
export class CreateProductUseCase implements IUseCase<CreateProductDto, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: CreateProductDto): Promise<any> {
        const product = await this.productRepo.create(input);

        return { product: product.id };
    }
}
