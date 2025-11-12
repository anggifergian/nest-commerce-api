import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateProductVariantDto } from './dto/create-product-variant.dto';
import { UpdateProductVariantDto } from './dto/update-product-variant.dto';

@Injectable()
export class ProductVariantService {
    constructor(private prisma: PrismaService) {}

    async create(payload: CreateProductVariantDto) {
        if (payload.productId) {
            const product = await this.prisma.product.findUnique({
                where: { id: payload.productId },
            });

            if (!product) {
                throw new NotFoundException('Product not found.');
            }
        }

        if (payload.sku) {
            const variant = await this.prisma.productVariant.findUnique({
                where: { sku: payload.sku },
            });

            if (variant) {
                throw new BadRequestException('Variant already exists.');
            }
        }

        return this.prisma.productVariant.create({
            data: {
                ...payload,
                totalSold: 0,
                isActive: true,
            },
        });
    }

    async update(variantId: string, dto: UpdateProductVariantDto) {
        return await this.prisma.$transaction(async (tx) => {
            const variant = await tx.productVariant.findUnique({
                where: { id: variantId },
            });
            if (!variant)
                throw new NotFoundException('Product variant not found.');

            console.log(dto);

            if (!Object.keys(dto).length)
                throw new BadRequestException('Invalid request body');

            // prevent duplicate sku if provided on the body
            if (dto.sku && dto.sku !== variant.sku) {
                const variantBySku = await tx.productVariant.findFirst({
                    where: { sku: dto.sku },
                });
                if (variantBySku)
                    throw new BadRequestException('SKU already exist');
            }

            await tx.productVariant.update({
                where: { id: variantId },
                data: { ...dto },
            });

            return {
                message: 'Update product variant successfully.',
                data: { productVariantId: variant.id },
            };
        });
    }

    async findAll() {
        return this.prisma.productVariant.findMany({
            orderBy: { updatedAt: 'desc' },
        });
    }
}
