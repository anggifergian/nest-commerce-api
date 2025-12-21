import { BadRequestException, Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryDetailStockMovementDto } from '../dto/query-detail-stock-movement.dto';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';

@Injectable()
export class GetStockMovementByWarehouseUseCase
    implements IUseCase<QueryDetailStockMovementDto & { id: string }, any>
{
    constructor(
        private warehouseRepo: WarehouseRepository,
        private stockMovementRepo: StockMovementRepository,
    ) {}

    async execute(
        input: QueryDetailStockMovementDto & { id: string },
    ): Promise<any> {
        const { id: warehouseId, ...query } = input;

        const exist = await this.warehouseRepo.findById(warehouseId);
        if (!exist) throw new BadRequestException('Warehouse not found');

        const result = await this.stockMovementRepo.findAllByWarehouseId(
            warehouseId,
            query,
        );

        return result;
    }
}
