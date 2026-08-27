import { Category as PrismaCategory } from 'generated/prisma/client';

import { CategoryEntity } from '@catalog/domain/entities/category.entity';

export class CategoryMapper {
    static toDomain(row: PrismaCategory): CategoryEntity {
        return new CategoryEntity(
            row.id,
            row.name,
            row.slug,
            row.description,
            row.isActive,
            row.createdAt,
            row.updatedAt,
        );
    }

    static toPersistence(entity: CategoryEntity): {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    } {
        return {
            id: entity.id,
            name: entity.name,
            slug: entity.slug,
            description: entity.description,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
}
