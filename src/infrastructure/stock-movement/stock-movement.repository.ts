import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import {
    MovementReferenceType,
    MovementType,
} from '@customTypes/stock/stock.type';
import { CreateStockMovementDto } from '@application/stock-movement/dto/create-stock-movement.dto';
import { PrismaService } from '@shared/db/prisma.service';
import { QueryStockMovementDto } from '@application/stock-movement/dto/query-stock-movement.dto';
import { QueryDetailStockMovementDto as QueryStockMovementByProductVariantDto } from '@application/stock-movement/dto/query-detail-stock-movement.dto';

@Injectable()
export class StockMovementRepository {
    constructor(private prisma: PrismaService) {}

    record(
        type: MovementType,
        data: CreateStockMovementDto,
        tx?: Prisma.TransactionClient,
    ) {
        const referenceTypeMap: Record<MovementType, MovementReferenceType> = {
            [MovementType.ADJUSTMENT]: MovementReferenceType.MANUAL_ADJUSTMENT,
            [MovementType.IN]: MovementReferenceType.PURCHASE,
            [MovementType.OUT]: MovementReferenceType.ORDER,
            [MovementType.RELEASE]: MovementReferenceType.ORDER,
            [MovementType.RESERVE]: MovementReferenceType.ORDER,
            [MovementType.RETURN]: MovementReferenceType.RETURN,
        };

        const db = tx ?? this.prisma;

        return db.stockMovement.create({
            data: {
                ...data,
                type,
                referenceType: data.referenceType ?? referenceTypeMap[type],
            },
        });
    }

    findAll(query: QueryStockMovementDto, warehouseId?: string) {
        const {
            type,
            referenceType,
            productVariantId,
            search,
            fromDate,
            toDate,
        } = query;

        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.stockMovement.findMany({
            where: {
                warehouseId,
                type,
                referenceType,
                productVariantId,
                ...(search && {
                    OR: [
                        { notes: { contains: search, mode: 'insensitive' } },
                        {
                            referenceId: {
                                contains: search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            variant: {
                                name: { contains: search, mode: 'insensitive' },
                            },
                        },
                    ],
                }),
                ...(fromDate || toDate
                    ? {
                          createdAt: {
                              ...(fromDate && { gte: fromDate }),
                              ...(toDate && { lte: toDate }),
                          },
                      }
                    : {}),
            },
            select: {
                type: true,
                quantity: true,
                referenceId: true,
                referenceType: true,
                notes: true,
                variant: {
                    select: {
                        id: true,
                        sku: true,
                        name: true,
                        uom: true,
                    },
                },
                warehouse: {
                    select: {
                        id: true,
                        code: true,
                        name: true,
                    },
                },
                createdAt: true,
            },
            orderBy: { createdAt: 'desc' },
            skip: offset,
            take: limit,
        });
    }

    findAllByProductVariantId(
        productVariantId: string,
        query: QueryStockMovementByProductVariantDto,
    ) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.stockMovement.findMany({
            orderBy: { createdAt: 'desc' },
            skip: offset,
            take: limit,
            where: {
                productVariantId,
                ...(query.reference && {
                    referenceId: {
                        contains: query.reference,
                        mode: 'insensitive',
                    },
                }),
            },
            select: {
                id: true,
                type: true,
                quantity: true,
                referenceId: true,
                referenceType: true,
                createdAt: true,
                warehouse: {
                    select: {
                        code: true,
                        name: true,
                    },
                },
            },
        });
    }

    findAllByWarehouseId(
        warehouseId: string,
        query: QueryStockMovementByProductVariantDto,
    ) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.stockMovement.findMany({
            orderBy: { createdAt: 'desc' },
            skip: offset,
            take: limit,
            where: {
                warehouseId,
                ...(query.reference && {
                    referenceId: {
                        contains: query.reference,
                        mode: 'insensitive',
                    },
                }),
            },
            select: {
                id: true,
                type: true,
                quantity: true,
                referenceId: true,
                referenceType: true,
                createdAt: true,
                variant: {
                    select: {
                        sku: true,
                        name: true,
                    },
                },
            },
        });
    }
}
