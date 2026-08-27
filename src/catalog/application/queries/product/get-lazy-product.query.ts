import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductListItem, ProductQueryRepository } from '@catalog/domain/repositories/product-query.repository';
import { QueryProductDto } from './dto/query-product.dto';

@Injectable()
export class GetLazyProductQuery implements IUseCase<QueryProductDto, ProductListItem[]> {
    constructor(private productQueryRepo: ProductQueryRepository) {}

    execute(input: QueryProductDto): Promise<ProductListItem[]> {
        return this.productQueryRepo.findAll(input);
    }
}
