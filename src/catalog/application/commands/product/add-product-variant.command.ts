import { Decimal } from 'decimal.js/decimal';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { AddProductVariantDto } from './dto/add-product-variant.dto';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';
import { ProductRepository } from '@catalog/domain/repositories/product.repository';
import { Injectable, NotFoundException } from '@nestjs/common';

type Props = AddProductVariantDto & { productId: string };

@Injectable()
export class AddProductVariantCommand implements IUseCase<Props, any> {
    constructor(private productRepo: ProductRepository) {}

    async execute(input: Props): Promise<any> {
        const product = await this.productRepo.findById(input.productId);
        if (!product) {
            throw new NotFoundException(`Product not found`);
        }

        const variant = ProductVariant.create({
            ...input,
            price: new Decimal(input.price),
        });

        await this.productRepo.insertVariant(input.productId, variant);

        return {
            variantId: variant.id,
        };
    }
}
