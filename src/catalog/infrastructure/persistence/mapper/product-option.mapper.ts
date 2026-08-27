import { ProductOption } from '@catalog/domain/entities/product-option.entity';

export class ProductOptionMapper {
    static toPersistence(entity: ProductOption) {
        return {
            id: entity.id,
            code: entity.getCode(),
            name: entity.getName(),
            values: {
                create: entity.getValues().map((value) => ({
                    id: value.id,
                    value: value.getValue(),
                })),
            },
        };
    }
}
