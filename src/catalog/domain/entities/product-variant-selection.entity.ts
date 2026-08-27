export class ProductVariantSelection {
    constructor(
        public readonly optionId: string,
        public readonly optionValueId: string,
    ) {}

    private static validate(data: { optionId: string; optionValueId: string }) {
        if (!data.optionId) throw new Error('optionId required');
        if (!data.optionValueId) throw new Error('optionValueId required');
    }

    static create(data: { optionId: string; optionValueId: string }) {
        ProductVariantSelection.validate(data);
        return new ProductVariantSelection(data.optionId, data.optionValueId);
    }

    static restore(data: { optionId: string; optionValueId: string }) {
        ProductVariantSelection.validate(data);
        return new ProductVariantSelection(data.optionId, data.optionValueId);
    }
}
