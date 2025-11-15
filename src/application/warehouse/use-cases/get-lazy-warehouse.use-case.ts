import { Injectable } from '@nestjs/common';

import { QueryWarehouseDto } from '@application/warehouse/dto/query-warehouse.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';

import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';

@Injectable()
export class GetLazyWarehouseUseCase
    implements IUseCase<QueryWarehouseDto, IApiResponse<any>>
{
    constructor(private warehouseRepo: WarehouseRepository) {}

    async execute(input: QueryWarehouseDto): Promise<IApiResponse<any>> {
        const data = await this.warehouseRepo.findAll(input);
        return { data };
    }
}
