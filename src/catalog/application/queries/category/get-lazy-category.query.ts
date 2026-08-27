import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';
import { QueryCategoryDto } from './dto/query-category.dto';

@Injectable()
export class GetLazyCategoryQuery implements IUseCase<QueryCategoryDto, any> {
    constructor(private categoryRepo: CategoryRepository) {}

    execute(input: QueryCategoryDto): Promise<any> {
        return this.categoryRepo.findAll(input);
    }
}
