import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { CreateProductDto } from '../dto/create-product.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';

import { ProductRepository } from '@infrastructure/product/product.repository';

@Injectable()
export class CreateProductUseCase
    implements IUseCase<CreateProductDto, IApiResponse<any>>
{
    constructor(private productRepo: ProductRepository) {}

    async execute(input: CreateProductDto): Promise<IApiResponse<any>> {
        const product = await this.productRepo.create(input);

        return {
            message: 'Create product success',
            data: { product: product.id },
        };
    }
}
