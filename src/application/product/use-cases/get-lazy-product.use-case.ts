import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryProductDto } from '@application/product/dto/query-product.dto';
import { ProductRepository } from '@infrastructure/product/product.repository';

@Injectable()
export class GetLazyProductUseCase implements IUseCase<QueryProductDto, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: QueryProductDto): Promise<any> {
        const data = await this.productRepo.findAll(input);
        return data;
    }
}
