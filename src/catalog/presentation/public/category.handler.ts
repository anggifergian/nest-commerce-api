import { Controller, Get, Param, Query } from '@nestjs/common';

import { QueryCategoryDto } from '@catalog/application/queries/category/dto/query-category.dto';
import { GetLazyCategoryQuery } from '@catalog/application/queries/category/get-lazy-category.query';
import { GetCategoryBySlugQuery } from '@catalog/application/queries/category/get-category-by-slug.query';

@Controller('categories')
export class CategoryHandler {
    constructor(
        private getLazyCategoryQuery: GetLazyCategoryQuery,
        private getCategoryBySlugQuery: GetCategoryBySlugQuery,
    ) {}

    @Get()
    findAll(@Query() query: QueryCategoryDto) {
        return this.getLazyCategoryQuery.execute(query);
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.getCategoryBySlugQuery.execute({ slug });
    }
}
