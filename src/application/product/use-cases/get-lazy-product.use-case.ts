import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryProductDto } from '@application/product/dto/query-product.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';

import { ProductRepository } from '@infrastructure/product/product.repository';

@Injectable()
export class GetLazyProductUseCase
    implements IUseCase<QueryProductDto, IApiResponse<any>>
{
    constructor(private productRepo: ProductRepository) {}

    async execute(input: QueryProductDto): Promise<IApiResponse<any>> {
        const data = await this.productRepo.findAll(input);
        return { data };
    }
}
