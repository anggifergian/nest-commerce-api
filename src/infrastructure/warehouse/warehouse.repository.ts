import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateWarehouseDto } from '@application/warehouse/dto/create-warehouse.dto';
import { QueryWarehouseDto } from '@application/warehouse/dto/query-warehouse.dto';

@Injectable()
export class WarehouseRepository {
    constructor(private prisma: PrismaService) {}

    create(data: CreateWarehouseDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.warehouse.create({ data });
    }

    findById(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.warehouse.findUnique({ where: { id } });
    }

    findByCode(code: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.warehouse.findUnique({ where: { code } });
    }

    findAll(query: QueryWarehouseDto) {
        const limit = Number(query.limit) > 0 ? Number(query.limit) : 20;
        const offset = Number(query.offset) >= 0 ? Number(query.offset) : 0;

        return this.prisma.warehouse.findMany({
            where: {
                ...(query.search && {
                    OR: [
                        {
                            name: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            code: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }),
                ...(query.code && {
                    code: { contains: query.code, mode: 'insensitive' },
                }),
            },
            orderBy: { createdAt: 'desc' },
            skip: offset,
            take: limit,
        });
    }

    findAllByProductVariantId(productVariantId: string) {
        return this.prisma.warehouse.findMany({
            select: {
                id: true,
                code: true,
                name: true,
                stocks: {
                    where: {
                        productVariantId,
                    },
                },
            },
        });
    }

    findByProductVariantIds(productVariantIds: string[]) {
        const minStock = 0;

        return this.prisma.warehouse.findMany({
            where: {
                stocks: {
                    some: {
                        productVariantId: {
                            in: productVariantIds,
                        },
                        availableQuantity: {
                            gt: minStock,
                        },
                    },
                },
                isActive: true, // Optional: only get active warehouses
            },
            select: {
                id: true,
                name: true,
                stocks: {
                    where: {
                        productVariantId: {
                            in: productVariantIds,
                        },
                        availableQuantity: {
                            gt: minStock,
                        },
                    },
                    select: {
                        id: true,
                        productVariantId: true,
                        availableQuantity: true,
                        reservedQuantity: true,
                    },
                },
            },
        });
    }
}
