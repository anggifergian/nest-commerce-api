import { randomUUID } from 'crypto';
import { ProductOptionValue } from './product-option-value.entity';

export class ProductOption {
    private _values: ProductOptionValue[] = [];

    constructor(
        public readonly id: string,
        private _code: string,
        private _name: string,
    ) {}

    static validateName(value: string) {
        const trimmed = value.trim();
        if (!trimmed.length) throw new Error('name required');
        if (trimmed.length > 100) throw new Error('name too long');
        return trimmed;
    }

    static validateCode(value: string) {
        const trimmed = value.trim().toLowerCase();
        if (!trimmed.length) throw new Error('code required');
        if (trimmed.length > 50) throw new Error('code too long');
        return trimmed;
    }

    static create(data: { name: string; values: string[] }) {
        const name = ProductOption.validateName(data.name);

        if (!data.values.length) {
            throw new Error('option must have at least one value');
        }

        const option = new ProductOption(randomUUID(), ProductOption.validateCode(name), name);

        for (const item of data.values) {
            option.addValue(item);
        }

        return option;
    }

    static restore(data: { id: string; code: string; name: string; values: ProductOptionValue[] }) {
        const code = ProductOption.validateCode(data.code);
        const name = ProductOption.validateName(data.name);

        const option = new ProductOption(data.id, code, name);
        option._values = [...data.values];
        return option;
    }

    getCode() {
        return this._code;
    }

    getName() {
        return this._name;
    }

    changeName(value: string) {
        this._name = ProductOption.validateName(value);
    }

    getValues() {
        return [...this._values];
    }

    addValue(value: string) {
        const normalized = value.trim();
        const duplicate = this._values.some((v) => {
            return v.getValue().toLowerCase() === normalized.toLowerCase();
        });

        if (duplicate) throw new Error(`value ${value} already exist`);

        const optionValue = ProductOptionValue.create({ value: normalized });
        this._values.push(optionValue);
        return optionValue.id;
    }
}
