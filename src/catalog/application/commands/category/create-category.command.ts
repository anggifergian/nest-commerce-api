import { BadRequestException, Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CreateCategoryCommand implements IUseCase<CreateCategoryDto, any> {
    constructor(private categoryRepo: CategoryRepository) {}

    async execute(input: CreateCategoryDto): Promise<any> {
        const existing = await this.categoryRepo.findBySlug(input.slug);
        if (existing) throw new BadRequestException('Slug already exists.');

        const category = await this.categoryRepo.create(input);
        return { category: category.id };
    }
}
