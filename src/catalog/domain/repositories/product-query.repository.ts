import { Decimal } from 'decimal.js/decimal';
import { ProductStatus, ProductVariantStatus } from 'generated/prisma/enums';

import { QueryProductDto } from '@catalog/application/queries/product/dto/query-product.dto';

export type ProductOptionValueSummary = {
    id: string;
    value: string;
};

export type ProductOptionSummary = {
    id: string;
    code: string;
    name: string;
    values: ProductOptionValueSummary[];
};

export type ProductVariantSelectionSummary = {
    optionId: string;
    optionCode: string;
    optionName: string;
    optionValueId: string;
    value: string;
};

export type ProductVariantSummary = {
    id: string;
    sku: string;
    name: string;
    price: Decimal;
    uom: string;
    weight: number;
    totalSold: number;
    status: ProductVariantStatus;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    selections: ProductVariantSelectionSummary[];
};

export type ProductListItem = {
    id: string;
    name: string;
    description: string | null;
    categoryId: string | null;
    isActive: boolean;
    status: ProductStatus;
    variantCount: number;
    minPrice: Decimal | null;
    maxPrice: Decimal | null;
    createdAt: Date;
    updatedAt: Date;
};

export type ProductDetail = {
    id: string;
    name: string;
    description: string | null;
    categoryId: string | null;
    isActive: boolean;
    status: ProductStatus;
    createdAt: Date;
    updatedAt: Date;
    options: ProductOptionSummary[];
    variants: ProductVariantSummary[];
};

export abstract class ProductQueryRepository {
    abstract findAll(query: QueryProductDto): Promise<ProductListItem[]>;
    abstract findById(id: string): Promise<ProductDetail | null>;
}
