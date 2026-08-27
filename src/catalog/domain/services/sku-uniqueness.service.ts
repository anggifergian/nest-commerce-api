import { ProductVariantRepository } from '../repositories/product-variant.repository';

export class SkuUniquenessService {
    constructor(private variantRepo: ProductVariantRepository) {}

    async ensureUnique(sku: string, excludeVariantId?: string): Promise<void> {
        const existing = await this.variantRepo.findBySku(sku);
        if (existing && existing.id !== excludeVariantId) {
            throw new Error(`SKU ${existing.sku} is already in use by another product.`);
        }
    }
}
