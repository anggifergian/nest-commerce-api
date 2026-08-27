import { Injectable } from '@nestjs/common';

import { PrismaService } from '@shared/db/prisma.service';
import {
    ProductDetail,
    ProductListItem,
    ProductQueryRepository,
    ProductVariantSummary,
} from '@catalog/domain/repositories/product-query.repository';
import { QueryProductDto } from '@catalog/application/queries/product/dto/query-product.dto';

@Injectable()
export class PrismaProductQueryRepository extends ProductQueryRepository {
    constructor(private prisma: PrismaService) {
        super();
    }

    async findAll(query: QueryProductDto): Promise<ProductListItem[]> {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        const rows = await this.prisma.product.findMany({
            select: {
                id: true,
                name: true,
                description: true,
                categoryId: true,
                isActive: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                variants: {
                    select: { price: true },
                },
            },
            where: {
                ...(query.search && {
                    name: { contains: query.search, mode: 'insensitive' },
                }),
                ...(query.status && { status: query.status }),
            },
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
        });

        return rows.map(({ variants, ...product }) => {
            const prices = variants.map((v) => v.price);
            return {
                ...product,
                variantCount: prices.length,
                minPrice: prices.length ? prices.reduce((min, p) => (p.lt(min) ? p : min)) : null,
                maxPrice: prices.length ? prices.reduce((max, p) => (p.gt(max) ? p : max)) : null,
            };
        });
    }

    async findById(id: string): Promise<ProductDetail | null> {
        const row = await this.prisma.product.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                description: true,
                categoryId: true,
                isActive: true,
                status: true,
                createdAt: true,
                updatedAt: true,
                options: {
                    orderBy: { code: 'asc' },
                    select: {
                        id: true,
                        code: true,
                        name: true,
                        values: {
                            orderBy: { value: 'asc' },
                            select: { id: true, value: true },
                        },
                    },
                },
                variants: {
                    orderBy: { createdAt: 'asc' },
                    select: {
                        id: true,
                        sku: true,
                        name: true,
                        price: true,
                        uom: true,
                        weight: true,
                        totalSold: true,
                        status: true,
                        isActive: true,
                        createdAt: true,
                        updatedAt: true,
                        Selections: {
                            select: {
                                optionId: true,
                                optionValueId: true,
                                option: { select: { code: true, name: true } },
                                optionValue: { select: { value: true } },
                            },
                        },
                    },
                },
            },
        });

        if (!row) return null;

        const variants: ProductVariantSummary[] = row.variants.map((v) => ({
            id: v.id,
            sku: v.sku,
            name: v.name,
            price: v.price,
            uom: v.uom,
            weight: v.weight,
            totalSold: v.totalSold,
            status: v.status,
            isActive: v.isActive,
            createdAt: v.createdAt,
            updatedAt: v.updatedAt,
            selections: v.Selections.map((s) => ({
                optionId: s.optionId,
                optionCode: s.option.code,
                optionName: s.option.name,
                optionValueId: s.optionValueId,
                value: s.optionValue.value,
            })),
        }));

        return {
            id: row.id,
            name: row.name,
            description: row.description,
            categoryId: row.categoryId,
            isActive: row.isActive,
            status: row.status,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            options: row.options,
            variants,
        };
    }
}
