import { Injectable } from '@nestjs/common';

import { QueryStockMovementDto } from '@application/stock-movement/dto/query-stock-movement.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';

import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';

@Injectable()
export class GetLazyStockMovementUseCase
    implements IUseCase<QueryStockMovementDto, IApiResponse<any>>
{
    constructor(private stockMovementRepo: StockMovementRepository) {}

    async execute(input: QueryStockMovementDto): Promise<IApiResponse<any>> {
        const data = await this.stockMovementRepo.findAll(input);
        return { data };
    }
}
