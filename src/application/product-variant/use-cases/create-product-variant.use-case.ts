import { BadRequestException, Injectable } from '@nestjs/common';

import { CreateProductVariantDto } from '@application/product-variant/dto/create-product-variant.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';

import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';

@Injectable()
export class CreateProductVariantUseCase
    implements IUseCase<CreateProductVariantDto, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private productVariantRepo: ProductVariantRepository,
    ) {}

    execute(input: CreateProductVariantDto): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            const existing = await this.productVariantRepo.findBySku(
                input.sku,
                tx,
            );

            if (existing)
                throw new BadRequestException('Product variant already exist.');

            const variant = await this.productVariantRepo.create(input);

            return {
                message: 'Create product variant success',
                data: {
                    sku: variant.sku,
                },
            };
        });
    }
}
