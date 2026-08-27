import { randomUUID } from 'crypto';

export class ProductOptionValue {
    constructor(
        public readonly id: string,
        private _value: string,
    ) {}

    private static validateValue(value: string): string {
        const trimmed = value.trim();
        if (!trimmed.length) throw new Error('value required');
        if (trimmed.length > 100) throw new Error('value too long');
        return trimmed;
    }

    static create(data: { value: string }) {
        const trimmed = ProductOptionValue.validateValue(data.value);
        return new ProductOptionValue(randomUUID(), trimmed);
    }

    static restore(data: { id: string; value: string }) {
        const trimmed = ProductOptionValue.validateValue(data.value);
        return new ProductOptionValue(data.id, trimmed);
    }

    getValue() {
        return this._value;
    }

    rename(value: string) {
        const trimmed = ProductOptionValue.validateValue(value);
        this._value = trimmed;
    }
}
