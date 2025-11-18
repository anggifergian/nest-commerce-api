import { IUseCase } from '@customTypes/common/use-case.interface';
import { BadRequestException, Injectable } from '@nestjs/common';
import { QueryDetailStockMovementDto } from '../dto/query-detail-stock-movement.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';

@Injectable()
export class GetStockMovementByWarehouseUseCase
    implements
        IUseCase<
            QueryDetailStockMovementDto & { id: string },
            IApiResponse<any>
        >
{
    constructor(
        private warehouseRepo: WarehouseRepository,
        private stockMovementRepo: StockMovementRepository,
    ) {}

    async execute(
        input: QueryDetailStockMovementDto & { id: string },
    ): Promise<IApiResponse<any>> {
        const { id: warehouseId, ...query } = input;

        const exist = await this.warehouseRepo.findById(warehouseId);
        if (!exist) throw new BadRequestException('Warehouse not found');

        const result = await this.stockMovementRepo.findAllByWarehouseId(
            warehouseId,
            query,
        );

        return {
            data: result,
        };
    }
}
