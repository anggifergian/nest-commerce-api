import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryStockDto } from '@application/stock/dto/query-stock.dto';

import { StockRepository } from '@infrastructure/stock/stock.repository';

@Injectable()
export class GetLazyStockUseCase implements IUseCase<QueryStockDto, any> {
    constructor(private stockRepo: StockRepository) {}

    async execute(input: QueryStockDto): Promise<any> {
        const data = await this.stockRepo.findAll(input);
        return data;
    }
}
