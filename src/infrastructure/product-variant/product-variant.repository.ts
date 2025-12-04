import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateProductVariantDto } from '@application/product-variant/dto/create-product-variant.dto';
import { QueryProductVariantDto } from '@application/product-variant/dto/query-product-variant.dto';
import { UpdateProductVariantDto } from '@application/product-variant/dto/update-product-variant.dto';

@Injectable()
export class ProductVariantRepository {
    constructor(private prisma: PrismaService) {}

    create(data: CreateProductVariantDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.productVariant.create({ data });
    }

    update(
        id: string,
        data: UpdateProductVariantDto,
        tx?: Prisma.TransactionClient,
    ) {
        const db = tx ?? this.prisma;
        return db.productVariant.update({ where: { id }, data });
    }

    findById(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.productVariant.findUnique({
            where: { id },
            select: {
                id: true,
                sku: true,
                name: true,
                price: true,
                weight: true,
                productId: true,
            },
        });
    }

    findByIdForOrder(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.productVariant.findUnique({
            where: { id },
            select: {
                id: true,
                productId: true,
                sku: true,
                name: true,
                price: true,
                weight: true,
            },
        });
    }

    findBySku(sku: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.productVariant.findUnique({ where: { sku } });
    }

    findBySkuForOrder(sku: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.productVariant.findUnique({
            where: { sku },
            select: { id: true, sku: true, weight: true, price: true },
        });
    }

    findAll(query: QueryProductVariantDto) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.productVariant.findMany({
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
            where: {
                ...(query.search && {
                    OR: [
                        {
                            name: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }),

                ...(query.sku && {
                    sku: { contains: query.sku, mode: 'insensitive' },
                }),

                ...(query.minPrice || query.maxPrice
                    ? {
                          price: {
                              ...(query.minPrice && { gte: query.minPrice }),
                              ...(query.maxPrice && { lte: query.maxPrice }),
                          },
                      }
                    : {}),
            },
        });
    }
}
