import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { ProductRepository } from '@catalog/domain/repositories/product.repository';

@Injectable()
export class HardDeleteProductCommand implements IUseCase<{ id: string }, any> {
    constructor(private readonly productRepo: ProductRepository) {}

    async execute(input: { id: string }): Promise<any> {
        try {
            const exists = await this.productRepo.findById(input.id);

            if (!exists) {
                throw new NotFoundException();
            }

            await this.productRepo.delete(input.id);
            return { success: true };
        } catch {
            return { success: false };
        }
    }
}
