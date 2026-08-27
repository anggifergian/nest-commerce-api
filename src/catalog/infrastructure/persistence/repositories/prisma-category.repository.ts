import { DatabaseClient } from '@shared/db/database-client.type';
import { CategoryEntity } from '@catalog/domain/entities/category.entity';
import { CategoryRepository } from '@catalog/domain/repositories/category.repository';
import { CreateCategoryDto } from '@catalog/application/commands/category/dto/create-category.dto';
import { QueryCategoryDto } from '@catalog/application/queries/category/dto/query-category.dto';
import { CategoryMapper } from '../mapper/category.mapper';

export class PrismaCategoryRepository extends CategoryRepository {
    constructor(private readonly db: DatabaseClient) {
        super();
    }

    withTransaction(db: DatabaseClient): CategoryRepository {
        return new PrismaCategoryRepository(db);
    }

    async create(data: CreateCategoryDto): Promise<CategoryEntity> {
        const row = await this.db.category.create({ data });
        return CategoryMapper.toDomain(row);
    }

    async update(entity: CategoryEntity): Promise<CategoryEntity> {
        const row = await this.db.category.update({
            where: { id: entity.id },
            data: CategoryMapper.toPersistence(entity),
        });
        return CategoryMapper.toDomain(row);
    }

    async findById(id: string): Promise<CategoryEntity | null> {
        const row = await this.db.category.findUnique({ where: { id } });
        return row ? CategoryMapper.toDomain(row) : null;
    }

    async findBySlug(slug: string): Promise<CategoryEntity | null> {
        const row = await this.db.category.findUnique({ where: { slug } });
        return row ? CategoryMapper.toDomain(row) : null;
    }

    async findAll(query: QueryCategoryDto): Promise<CategoryEntity[]> {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        const rows = await this.db.category.findMany({
            orderBy: { name: 'asc' },
            skip: offset,
            take: limit,
            where: {
                ...(query.search && {
                    name: { contains: query.search, mode: 'insensitive' },
                }),
                ...(query.isActive !== undefined && {
                    isActive: query.isActive,
                }),
            },
        });

        return rows.map((row) => CategoryMapper.toDomain(row));
    }
}
