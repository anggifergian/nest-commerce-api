import { Decimal } from 'decimal.js/decimal';

import { ProductVariantStatus } from '@customTypes/product/product-status.type';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';

type ProductVariantRow = {
    id: string;
    productId: string;
    sku: string;
    name: string;
    uom: string;
    price: Decimal;
    weight: number;
    totalSold: number;
    status: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
};

export class ProductVariantMapper {
    static toDomain(row: ProductVariantRow): ProductVariant {
        return ProductVariant.restore({
            id: row.id,
            productId: row.productId,
            sku: row.sku,
            name: row.name,
            uom: row.uom,
            weight: row.weight,
            price: new Decimal(row.price),
            totalSold: row.totalSold,
            status: row.status as ProductVariantStatus,
            isActive: row.isActive,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
        });
    }

    static toPersistence(entity: ProductVariant) {
        return {
            id: entity.id,
            productId: entity.productId,
            sku: entity.sku,
            name: entity.getName(),
            uom: entity.uom,
            price: entity.price,
            weight: entity.weight,
            totalSold: entity.totalSold,
            status: entity.status,
            isActive: entity.isActive,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
        };
    }
}
