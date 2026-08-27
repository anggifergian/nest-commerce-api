import { ProductOption } from '../entities/product-option.entity';
import { ProductVariantSelection } from '../entities/product-variant-selection.entity';

export class VariantMetrixService {
    generatePermutations(options: ProductOption[]) {
        return options.reduce<ProductVariantSelection[][]>((acc, curr) => {
            const values = curr.getValues();

            return acc.flatMap((combination) => {
                return values.map((value) => {
                    return [
                        ...combination,
                        ProductVariantSelection.create({ optionId: curr.id, optionValueId: value.id }),
                    ];
                });
            });
        }, []);
    }
}
