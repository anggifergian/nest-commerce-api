import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { TransactionManager } from '@shared/db/transaction-manager';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';

@Injectable()
export class DeleteCategoryCommand implements IUseCase<{ id: string }, any> {
    constructor(
        private tm: TransactionManager,
        private categoryRepo: CategoryRepository,
    ) {}

    execute(input: { id: string }): Promise<any> {
        return this.tm.run(async (db) => {
            const repo = this.categoryRepo.withTransaction(db);

            const existing = await repo.findById(input.id);
            if (!existing) throw new NotFoundException('Category not found.');

            await repo.update(existing.patch({ isActive: false }));
            return { category: input.id };
        });
    }
}
