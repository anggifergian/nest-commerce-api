import { BadRequestException, Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';

@Injectable()
export class GetLazyWarehouseByProductVariantUseCase implements IUseCase<{ id: string }, any> {
    constructor(
        private productVariantRepo: ProductVariantRepository,
        private warehouseRepo: WarehouseRepository,
    ) {}

    async execute(input: { id: string }): Promise<any> {
        const exist = await this.productVariantRepo.findById(input.id);
        if (!exist) throw new BadRequestException('Product variant not found');

        const data = await this.warehouseRepo.findAllByProductVariantId(input.id);

        return data;
    }
}
