import { BadRequestException, Injectable } from '@nestjs/common';

import { QueryDetailStockMovementDto } from '@application/stock-movement/dto/query-detail-stock-movement.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';

@Injectable()
export class GetStockMovementByProductVariantUseCase
    implements
        IUseCase<
            QueryDetailStockMovementDto & { id: string },
            IApiResponse<any>
        >
{
    constructor(
        private productVariantRepo: ProductVariantRepository,
        private stockMovementRepo: StockMovementRepository,
    ) {}

    async execute(
        input: QueryDetailStockMovementDto & { id: string },
    ): Promise<IApiResponse<any>> {
        const { id: productVariantId, ...query } = input;

        const exist = await this.productVariantRepo.findById(productVariantId);
        if (!exist) throw new BadRequestException('Product not found');

        const result = await this.stockMovementRepo.findAllByProductVariantId(
            productVariantId,
            query,
        );

        return {
            data: result,
        };
    }
}
