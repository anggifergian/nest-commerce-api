import { BadRequestException, Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { TransactionManager } from '@shared/db/transaction-manager';
import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';
import { CreateVariantDto } from './dto/create-variant.dto';

@Injectable()
export class CreateVariantCommand implements IUseCase<CreateVariantDto, any> {
    constructor(
        private tm: TransactionManager,
        private productVariantRepo: ProductVariantRepository,
    ) {}

    execute(input: CreateVariantDto): Promise<any> {
        return this.tm.run(async (db) => {
            const repo = this.productVariantRepo.withTransaction(db);

            const existing = await repo.findBySku(input.sku);
            if (existing) throw new BadRequestException('Product variant already exist.');

            const variant = await repo.create(input);
            return { sku: variant.sku };
        });
    }
}
