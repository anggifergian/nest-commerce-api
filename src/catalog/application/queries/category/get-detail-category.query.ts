import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';

@Injectable()
export class GetDetailCategoryQuery implements IUseCase<{ id: string }, any> {
    constructor(private categoryRepo: CategoryRepository) {}

    async execute(input: { id: string }): Promise<any> {
        const category = await this.categoryRepo.findById(input.id);
        if (!category) throw new NotFoundException('Category not found.');
        return category;
    }
}
