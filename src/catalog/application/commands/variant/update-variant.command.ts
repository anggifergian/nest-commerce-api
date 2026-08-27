import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { TransactionManager } from '@shared/db/transaction-manager';
import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';
import { UpdateVariantDto } from './dto/update-variant.dto';

@Injectable()
export class UpdateVariantCommand implements IUseCase<UpdateVariantDto & { id: string }, any> {
    constructor(
        private tm: TransactionManager,
        private productVariantRepo: ProductVariantRepository,
    ) {}

    execute(input: UpdateVariantDto & { id: string }): Promise<any> {
        return this.tm.run(async (db) => {
            const { id, ...rest } = input;
            const repo = this.productVariantRepo.withTransaction(db);

            const existing = await repo.findById(id);
            if (!existing) throw new NotFoundException('Product variant not found');

            if (!Object.keys(rest).length) throw new BadRequestException('Invalid request body');

            if (rest.sku && rest.sku !== existing.sku) {
                const variantBySku = await repo.findBySku(rest.sku);
                if (variantBySku) throw new BadRequestException('SKU already exist');
            }

            await repo.update(id, rest);
            return { sku: rest.sku };
        });
    }
}
