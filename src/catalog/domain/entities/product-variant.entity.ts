import { randomUUID } from 'crypto';
import { Decimal } from 'decimal.js/decimal';

import { ProductVariantStatus } from '@customTypes/product/product-status.type';
import { ProductVariantSelection } from './product-variant-selection.entity';

export class ProductVariant {
    private _selections: ProductVariantSelection[] = [];

    constructor(
        public readonly id: string,
        public readonly productId: string,
        public readonly sku: string,
        private _name: string,
        public readonly uom: string,
        public readonly weight: number,
        public readonly price: Decimal,
        public readonly totalSold: number,
        public readonly status: ProductVariantStatus,
        public readonly isActive: boolean,
        public readonly createdAt: Date,
        public readonly updatedAt: Date,
    ) {}

    private static validateSku(value: string) {
        const trimmed = value.trim();
        if (trimmed.length === 0) throw new Error('sku required');
        if (trimmed.length > 20) throw new Error('sku too long');
        return trimmed;
    }

    private static validateName(value: string) {
        const trimmed = value.trim();
        if (trimmed.length === 0) throw new Error('name required');
        if (trimmed.length > 255) throw new Error('name too long');
        return trimmed;
    }

    static create(data: {
        productId: string;
        sku: string;
        name: string;
        uom: string;
        price: Decimal;
        weight: number;
        selections?: ProductVariantSelection[];
    }) {
        if (!data.productId) throw new Error('productId required');

        const sku = ProductVariant.validateSku(data.sku);
        const name = ProductVariant.validateName(data.name);

        const now = new Date();

        const variant = new ProductVariant(
            randomUUID(),
            data.productId,
            sku,
            name,
            data.uom,
            data.weight,
            data.price,
            0,
            ProductVariantStatus.ACTIVE,
            true,
            now,
            now,
        );

        if (data.selections) {
            variant._selections = [...data.selections];
        }

        return variant;
    }

    static restore(data: {
        id: string;
        productId: string;
        sku: string;
        name: string;
        uom: string;
        price: Decimal;
        weight: number;
        totalSold: number;
        status: ProductVariantStatus;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        selections?: ProductVariantSelection[];
    }) {
        const sku = ProductVariant.validateSku(data.sku);
        const name = ProductVariant.validateName(data.name);

        const variant = new ProductVariant(
            data.id,
            data.productId,
            sku,
            name,
            data.uom,
            data.weight,
            data.price,
            data.totalSold,
            data.status,
            data.isActive,
            data.createdAt,
            data.updatedAt,
        );

        if (data.selections) {
            variant._selections = [...data.selections];
        }

        return variant;
    }

    getName() {
        return this._name;
    }

    changeName(value: string) {
        this._name = ProductVariant.validateName(value);
    }

    getSelections() {
        return [...this._selections];
    }

    addSelection(selection: ProductVariantSelection) {
        this._selections.push(selection);
    }

    static createCombinationKey(selections: ProductVariantSelection[]) {
        return selections
            .map((s) => `${s.optionId}:${s.optionValueId}`)
            .sort()
            .join('|');
    }

    getCombinationKey() {
        return ProductVariant.createCombinationKey(this._selections);
    }
}
