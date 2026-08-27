import { DatabaseClient } from '@shared/db/database-client.type';
import { CategoryEntity } from '@catalog/domain/entities/category.entity';
import { CreateCategoryDto } from '@catalog/application/commands/category/dto/create-category.dto';
import { QueryCategoryDto } from '@catalog/application/queries/category/dto/query-category.dto';

export abstract class CategoryRepository {
    abstract withTransaction(db: DatabaseClient): CategoryRepository;
    abstract create(data: CreateCategoryDto): Promise<CategoryEntity>;
    abstract update(entity: CategoryEntity): Promise<CategoryEntity>;
    abstract findById(id: string): Promise<CategoryEntity | null>;
    abstract findBySlug(slug: string): Promise<CategoryEntity | null>;
    abstract findAll(query: QueryCategoryDto): Promise<CategoryEntity[]>;
}
