import { Product as PrismaProduct } from 'generated/prisma/client';

import { ProductStatus } from '@customTypes/product/product-status.type';
import { ProductEntity } from '@catalog/domain/entities/product.entity';

export class ProductMapper {
    static toDomain(row: PrismaProduct): ProductEntity {
        return new ProductEntity(
            row.id,
            row.name,
            row.description,
            row.categoryId,
            row.isActive,
            row.status as ProductStatus,
        );
    }

    static toPersistence(entity: ProductEntity) {
        return {
            id: entity.id,
            name: entity.name,
            description: entity.description,
            categoryId: entity.categoryId,
            isActive: entity.isActive,
            status: entity.status,
        };
    }
}
