import { Injectable } from '@nestjs/common';

import { QueryWarehouseDto } from '@application/warehouse/dto/query-warehouse.dto';
import { IUseCase } from '@customTypes/common/use-case.interface';

import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';

@Injectable()
export class GetLazyWarehouseUseCase
    implements IUseCase<QueryWarehouseDto, any>
{
    constructor(private warehouseRepo: WarehouseRepository) {}

    async execute(input: QueryWarehouseDto): Promise<any> {
        const data = await this.warehouseRepo.findAll(input);
        return data;
    }
}
