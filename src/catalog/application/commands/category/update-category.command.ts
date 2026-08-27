import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { TransactionManager } from '@shared/db/transaction-manager';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class UpdateCategoryCommand implements IUseCase<UpdateCategoryDto & { id: string }, any> {
    constructor(
        private tm: TransactionManager,
        private categoryRepo: CategoryRepository,
    ) {}

    execute(input: UpdateCategoryDto & { id: string }): Promise<any> {
        return this.tm.run(async (db) => {
            const { id, ...rest } = input;
            const repo = this.categoryRepo.withTransaction(db);

            const existing = await repo.findById(id);
            if (!existing) throw new NotFoundException('Category not found.');

            if (!Object.keys(rest).length) throw new BadRequestException('Invalid request body.');

            if (rest.slug && rest.slug !== existing.slug) {
                const bySlug = await repo.findBySlug(rest.slug);
                if (bySlug) throw new BadRequestException('Slug already exists.');
            }

            const updated = existing.patch(rest);
            const category = await repo.update(updated);
            return { category: category.id };
        });
    }
}
