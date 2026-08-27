import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { IListPaginated } from '@customTypes/common/list-paginated.type';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';
import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';
import { QueryVariantDto } from './dto/query-variant.dto';

@Injectable()
export class GetLazyVariantQuery implements IUseCase<QueryVariantDto, IListPaginated<ProductVariant>> {
    constructor(private productVariantRepo: ProductVariantRepository) {}

    async execute(input: QueryVariantDto): Promise<IListPaginated<ProductVariant>> {
        const data = await this.productVariantRepo.findAll(input);
        return {
            data,
            meta: {
                offset: input.offset,
                limit: input.limit,
            },
        };
    }
}
