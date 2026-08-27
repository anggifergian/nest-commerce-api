import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';

export class ProductVariantResponseMapper {
    static list(data: ProductVariant[]) {
        return data.map((item) => this.listItem(item));
    }

    static listItem(data: ProductVariant) {
        return {
            ...data,
            updatedAt: data.updatedAt.toISOString(),
        };
    }

    static detail(data: ProductVariant) {
        return {
            ...data,
            updatedAt: data.updatedAt.toISOString(),
        };
    }
}
