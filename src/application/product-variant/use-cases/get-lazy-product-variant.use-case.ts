import { Injectable } from '@nestjs/common';

import { QueryProductVariantDto } from '@application/product-variant/dto/query-product-variant.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';

import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';

@Injectable()
export class GetLazyProductVariantUseCase
    implements IUseCase<QueryProductVariantDto, IApiResponse<any>>
{
    constructor(private productVariantRepo: ProductVariantRepository) {}

    async execute(input: QueryProductVariantDto): Promise<IApiResponse<any>> {
        const data = await this.productVariantRepo.findAll(input);
        return { data };
    }
}
