import { Decimal } from 'decimal.js/decimal';

import { DatabaseClient } from '@shared/db/database-client.type';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';
import { CreateVariantDto } from '@catalog/application/commands/variant/dto/create-variant.dto';
import { UpdateVariantDto } from '@catalog/application/commands/variant/dto/update-variant.dto';
import { QueryVariantDto } from '@catalog/application/queries/variant/dto/query-variant.dto';

export type ProductVariantForOrder = {
    id: string;
    productId: string;
    sku: string;
    name: string;
    price: Decimal;
    weight: number;
};

export type ProductVariantSkuForOrder = {
    id: string;
    sku: string;
    weight: number;
    price: Decimal;
};

export abstract class ProductVariantRepository {
    abstract withTransaction(db: DatabaseClient): ProductVariantRepository;
    abstract create(data: CreateVariantDto): Promise<ProductVariant>;
    abstract update(id: string, data: UpdateVariantDto): Promise<ProductVariant>;
    abstract findById(id: string): Promise<ProductVariant | null>;
    abstract findByIdForOrder(id: string): Promise<ProductVariantForOrder | null>;
    abstract findBySku(sku: string): Promise<ProductVariant | null>;
    abstract findBySkuForOrder(sku: string): Promise<ProductVariantSkuForOrder | null>;
    abstract findAll(query: QueryVariantDto): Promise<ProductVariant[]>;
}
