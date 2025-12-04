import { QueryOrderDto } from '@application/order/dto/query-order.dto';
import { Injectable } from '@nestjs/common';
import { Decimal } from 'decimal.js/decimal';
import { Prisma } from 'generated/prisma/client';

import { PrismaService } from '@shared/db/prisma.service';

@Injectable()
export class OrderRepository {
    constructor(private prisma: PrismaService) {}

    initOrder(
        data: {
            orderNumber: string;
            subtotal: Decimal;
            totalAmount: Decimal;
            userId: string;
        },
        tx?: Prisma.TransactionClient,
    ) {
        const db = tx ?? this.prisma;
        return db.order.create({
            data: {
                orderNumber: data.orderNumber,
                subtotal: data.subtotal.toString(),
                totalAmount: data.totalAmount.toString(),
                userId: data.userId,
                status: 'WAITING_PAYMENT',
            },
        });
    }

    updateStatus(data: { orderNo: string; status: string }) {
        return this.prisma.order.update({
            where: { orderNumber: data.orderNo },
            data: { status: data.status },
        });
    }

    findById(id: string) {
        return this.prisma.order.findUnique({ where: { id } });
    }

    findByOrderNo(orderNumber: string) {
        return this.prisma.order.findUnique({ where: { orderNumber } });
    }

    findAll(query: QueryOrderDto, warehouseId?: string) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.order.findMany({
            take: limit,
            skip: offset,
            where: {
                ...(warehouseId && { warehouseId }),
            },
            select: {
                id: true,
                orderNumber: true,
                status: true,
                subtotal: true,
                totalAmount: true,
                user: {
                    select: {
                        id: true,
                        email: true,
                    },
                },
                warehouse: {
                    select: {
                        id: true,
                        code: true,
                    },
                },
                updatedAt: true,
            },
        });
    }
}
