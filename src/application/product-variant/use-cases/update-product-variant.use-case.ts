import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { UpdateProductVariantDto } from '@application/product-variant/dto/update-product-variant.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';

import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';

@Injectable()
export class UpdateProductVariantUseCase
    implements
        IUseCase<UpdateProductVariantDto & { id: string }, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private productVariantRepo: ProductVariantRepository,
    ) {}

    execute(
        input: UpdateProductVariantDto & { id: string },
    ): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            const { id, ...rest } = input;

            const existing = await this.productVariantRepo.findById(id, tx);
            if (!existing)
                throw new NotFoundException('Product variant not found');

            if (!Object.keys(rest).length)
                throw new BadRequestException('Invalid request body');

            // prevent duplicate sku if provided on the body
            if (rest.sku && rest.sku !== existing.sku) {
                const variantBySku = await this.productVariantRepo.findBySku(
                    rest.sku,
                    tx,
                );
                if (variantBySku)
                    throw new BadRequestException('SKU already exist');
            }

            await this.productVariantRepo.update(id, rest, tx);

            return {
                message: 'Update product variant success',
                data: { sku: rest.sku },
            };
        });
    }
}
