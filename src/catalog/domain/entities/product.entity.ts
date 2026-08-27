import { randomUUID } from 'crypto';
import { Decimal } from 'decimal.js/decimal';

import { ProductStatus } from '@customTypes/product/product-status.type';
import { ProductVariant } from './product-variant.entity';
import { ProductVariantSelection } from './product-variant-selection.entity';
import { ProductOption } from './product-option.entity';

export class ProductEntity {
    private _variants: ProductVariant[] = [];
    private _options = new Map<string, ProductOption>();

    constructor(
        public readonly id: string,
        private _name: string,
        private _description: string | null,
        private _categoryId: string | null,
        public readonly isActive: boolean,
        public readonly status: ProductStatus,
    ) {}

    private static validateName(value: string) {
        const trimmed = value.trim();
        if (trimmed.length === 0) throw new Error('name required');
        if (trimmed.length > 255) throw new Error('name too long');
        return trimmed;
    }

    private static validateDesc(value?: string) {
        if (value == null) return null;
        const trimmed = value.trim();
        if (!trimmed) return null;
        if (trimmed.length > 255) throw new Error('description too long');
        return trimmed;
    }

    static create(data: { name: string; description?: string; categoryId: string }) {
        if (!data.categoryId) throw new Error('categoryId required');

        const name = ProductEntity.validateName(data.name);
        const desc = ProductEntity.validateDesc(data.description);

        return new ProductEntity(randomUUID(), name, desc, data.categoryId, false, ProductStatus.DRAFT);
    }

    static restore(data: {
        id: string;
        name: string;
        description?: string;
        categoryId: string | null;
        isActive: boolean;
        status: ProductStatus;
        options?: ProductOption[];
        variants?: ProductVariant[];
    }) {
        const name = ProductEntity.validateName(data.name);
        const desc = ProductEntity.validateDesc(data.description);

        const product = new ProductEntity(data.id, name, desc, data.categoryId, data.isActive, data.status);

        if (data.options) {
            for (const option of data.options) {
                product._options.set(option.getCode(), option);
            }
        }

        if (data.variants) {
            product._variants = [...data.variants];
        }

        return product;
    }

    get name() {
        return this._name;
    }

    get description() {
        return this._description;
    }

    get categoryId() {
        return this._categoryId;
    }

    changeName(value: string) {
        this._name = ProductEntity.validateName(value);
    }

    changeDescription(value: string) {
        this._description = ProductEntity.validateDesc(value);
    }

    changeCategory(categoryId: string) {
        this._categoryId = categoryId;
    }

    getVariants() {
        return [...this._variants];
    }

    getOptions() {
        return [...this._options.values()];
    }

    addOption(input: { name: string; values: string[] }) {
        const option = ProductOption.create({
            name: input.name,
            values: [...new Set(input.values)],
        });

        const isDuplicate = this.getOptions().some((opt) => opt.getCode() === option.getCode());
        if (isDuplicate) throw new Error(`option ${option.getCode()} already exist`);

        this._options.set(option.getCode(), option);
        // note: return should be option.id, need to handle save multiple options
        // in the AddProductOption use-case
        return option;
    }

    configureOptions(optionsDto: { name: string; values: string[] }[]) {
        const uniqueInput = new Set<string>();

        for (const item of optionsDto) {
            const optionName = item.name.trim().toLowerCase();

            if (uniqueInput.has(optionName)) {
                throw new Error(`found duplicate name in input: ${item.name}`);
            }

            uniqueInput.add(optionName);

            if (this._options.has(optionName)) {
                throw new Error(`option ${item.name} already exists.`);
            }
        }

        const created: ProductOption[] = [];

        for (const item of optionsDto) {
            const uniqueValue = new Set(item.values.map((value) => value.trim().toLowerCase()));

            const option = ProductOption.create({
                name: item.name,
                values: [...uniqueValue],
            });

            this._options.set(option.getCode(), option);
            created.push(option);
        }

        return created;
    }

    private normalize(value: string) {
        return value.trim().toLowerCase();
    }

    private checkSku(input: string) {
        const sku = input.trim();
        if (this._variants.some((v) => v.sku === sku)) {
            throw new Error(`sku '${sku}' already exists`);
        }
    }

    private resolveSelections(options: { optionCode: string; value: string }[]) {
        const selections: ProductVariantSelection[] = [];
        const seenOptions = new Set<string>();

        for (const item of options) {
            const { optionCode, value } = item;

            const currOptionCode = this.normalize(optionCode);

            if (seenOptions.has(currOptionCode)) {
                throw new Error('found duplicate option');
            }

            const option = this._options.get(currOptionCode);

            if (!option) {
                throw new Error('found invalid option');
            }

            const currOptionValue = this.normalize(value);

            const optionValue = option.getValues().find((v) => v.getValue().toLowerCase() === currOptionValue);

            if (!optionValue) {
                throw new Error(`found invalid option value`);
            }

            seenOptions.add(currOptionCode);

            selections.push(
                ProductVariantSelection.create({
                    optionId: option.id,
                    optionValueId: optionValue.id,
                }),
            );
        }

        for (const optionCode of this._options.keys()) {
            if (!seenOptions.has(optionCode)) {
                throw new Error(`missing option variant ${optionCode}`);
            }
        }

        return selections;
    }

    addVariant(data: {
        sku: string;
        name: string;
        uom: string;
        price: Decimal;
        weight: number;
        selectedOptions?: { optionCode: string; value: string }[];
    }) {
        this.checkSku(data.sku);

        const selections = this.resolveSelections(data.selectedOptions ?? []);

        const combinationKey = ProductVariant.createCombinationKey(selections);

        const duplicateCombination = this._variants.some((v) => v.getCombinationKey() === combinationKey);

        if (duplicateCombination) {
            throw new Error('variant combination already exist');
        }

        const variant = ProductVariant.create({
            productId: this.id,
            sku: data.sku,
            name: data.name,
            uom: data.uom,
            price: data.price,
            weight: data.weight,
            selections,
        });

        this._variants.push(variant);

        return variant;
    }

    configureVariants(
        data: {
            sku: string;
            name: string;
            uom: string;
            price: Decimal;
            weight: number;
            selectedOptions?: { optionCode: string; value: string }[];
        }[],
    ) {
        const newVariants: ProductVariant[] = [];
        const seenSKUs = new Set<string>();
        const seenCombinations = new Set<string>();

        for (const item of data) {
            const sku = item.sku.trim();

            // 1. Validate SKU within request
            if (seenSKUs.has(sku)) {
                throw new Error(`duplicate sku '${sku}' in request`);
            }

            // 2. Validate SKU against existing aggregate
            this.checkSku(item.sku);

            seenSKUs.add(sku);

            // 3. Resolve and validate selections
            const selections = this.resolveSelections(item.selectedOptions ?? []);

            // 4. Validate duplicate combination within request
            const combinationKey = ProductVariant.createCombinationKey(selections);

            if (seenCombinations.has(combinationKey)) {
                throw new Error(`found duplicate variant combination in request`);
            }

            if (this._variants.some((v) => v.getCombinationKey() === combinationKey)) {
                throw new Error(`variant combination already exists`);
            }

            seenCombinations.add(combinationKey);

            // 5. Validate/create domain object WITHOUT mutating aggregate
            const variant = ProductVariant.create({
                productId: this.id,
                sku,
                name: item.name,
                uom: item.uom,
                price: item.price,
                weight: item.weight,
                selections,
            });

            newVariants.push(variant);
        }

        // 6. Commit only after ALL validation succeeds
        this._variants.push(...newVariants);

        return newVariants;
    }
}
