import { Injectable } from '@nestjs/common';

import { Prisma } from '../../../generated/prisma/client';
import { MovementReferenceType, MovementType } from '@customTypes/stock.type';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { QueryStockMovementDto } from './dto/query-stock-movement.dto';

@Injectable()
export class StockMovementService {
    constructor(private prisma: PrismaService) {}

    private async createStockMovement(
        tx: Prisma.TransactionClient,
        payload: CreateStockMovementDto,
        type: MovementType,
        referenceType: MovementReferenceType,
    ) {
        return tx.stockMovement.create({
            data: {
                ...payload,
                type,
                referenceType,
            },
        });
    }

    recordMovement(
        tx: Prisma.TransactionClient,
        payload: CreateStockMovementDto,
        type: MovementType,
    ) {
        const referenceTypeMap: Record<MovementType, MovementReferenceType> = {
            [MovementType.ADJUSTMENT]: MovementReferenceType.MANUAL_ADJUSTMENT,
            [MovementType.IN]: MovementReferenceType.PURCHASE,
            [MovementType.OUT]: MovementReferenceType.ORDER,
            [MovementType.RELEASE]: MovementReferenceType.ORDER,
            [MovementType.RESERVE]: MovementReferenceType.ORDER,
            [MovementType.RETURN]: MovementReferenceType.RETURN,
        };

        return this.createStockMovement(
            tx,
            payload,
            type,
            payload.referenceType ?? referenceTypeMap[type],
        );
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
                variant: {
                    select: {
                        id: true,
                        sku: true,
                        name: true,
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
}
