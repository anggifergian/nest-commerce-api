import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';

@Injectable()
export class GetCategoryBySlugQuery implements IUseCase<{ slug: string }, any> {
    constructor(private categoryRepo: CategoryRepository) {}

    async execute(input: { slug: string }): Promise<any> {
        const category = await this.categoryRepo.findBySlug(input.slug);
        if (!category) throw new NotFoundException('Category not found.');
        return category;
    }
}
