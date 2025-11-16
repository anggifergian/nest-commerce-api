import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import { PrismaService } from '@shared/db/prisma.service';
import { QueryStockDto } from '@application/stock/dto/query-stock.dto';
import { CreateStockDto } from '@application/stock/dto/create-stock.dto';

// Infra-level
@Injectable()
export class StockRepository {
    constructor(private prisma: PrismaService) {}

    findById(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.stock.findUnique({ where: { id } });
    }

    findByProductVariantAndWarehouse(
        productVariantId: string,
        warehouseId: string,
        tx?: Prisma.TransactionClient,
    ) {
        const db = tx ?? this.prisma;
        return db.stock.findFirst({
            where: {
                productVariantId,
                warehouseId,
            },
        });
    }

    updateQuantity(
        data: {
            id: string;
            reservedQuantity?: number;
            availableQuantity?: number;
        },
        tx?: Prisma.TransactionClient,
    ) {
        const db = tx ?? this.prisma;
        const { id, reservedQuantity, availableQuantity } = data;

        return db.stock.update({
            where: { id },
            data: {
                ...(availableQuantity !== undefined && { availableQuantity }),
                ...(reservedQuantity !== undefined && { reservedQuantity }),
            },
        });
    }

    create(data: CreateStockDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.stock.create({
            data: {
                ...data,
                productVariantId: data.productVariantId,
                warehouseId: data.warehouseId,
                availableQuantity: data.quantity,
                reservedQuantity: 0,
            },
        });
    }

    findAll(query: QueryStockDto) {
        const { warehouseId } = query;

        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.stock.findMany({
            where: {
                warehouseId,
                ...(query.search && {
                    OR: [
                        {
                            variant: {
                                name: {
                                    contains: query.search,
                                    mode: 'insensitive',
                                },
                            },
                        },
                    ],
                }),
            },
            select: {
                id: true,
                availableQuantity: true,
                reservedQuantity: true,
                warehouse: {
                    select: {
                        id: true,
                        code: true,
                        name: true,
                    },
                },
                variant: {
                    select: {
                        id: true,
                        sku: true,
                        name: true,
                        price: true,
                        weight: true,
                        totalSold: true,
                        attributes: true,
                        product: {
                            select: {
                                id: true,
                                name: true,
                                description: true,
                                category: true,
                            },
                        },
                    },
                },
                updatedAt: true,
            },
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
        });
    }
}
