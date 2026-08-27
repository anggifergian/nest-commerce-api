import { QueryOrderDto } from '@application/order/dto/query-order.dto';
import { Injectable } from '@nestjs/common';
import { Decimal } from 'decimal.js/decimal';
import { Prisma } from 'generated/prisma/client';

import { PrismaService } from '@shared/db/prisma.service';
import { OrderStatus } from '@customTypes/order/order-status.type';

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
                status: OrderStatus.PENDING_PAYMENT,
            },
        });
    }

    private updateStatus(data: { orderId: string }, status: OrderStatus, tx: Prisma.TransactionClient) {
        return tx.order.update({
            where: { id: data.orderId },
            data: { status },
        });
    }

    markPaid(orderId: string, tx: Prisma.TransactionClient) {
        const status = OrderStatus.PAID;
        return this.updateStatus({ orderId }, status, tx);
    }

    markFailed(orderId: string, tx: Prisma.TransactionClient) {
        const status = OrderStatus.PAYMENT_FAILED;
        return this.updateStatus({ orderId }, status, tx);
    }

    markExpired(orderId: string, tx: Prisma.TransactionClient) {
        const status = OrderStatus.PAYMENT_EXPIRED;
        return this.updateStatus({ orderId }, status, tx);
    }

    findOrderDetail(id: string) {
        return this.prisma.order.findUnique({
            where: { id },
            select: {
                id: true,
                orderNumber: true,
                status: true,
                subtotal: true,
                totalAmount: true,
                items: {
                    select: {
                        id: true,
                        quantity: true,
                        basePrice: true,
                        finalPrice: true,
                        subtotal: true,
                        variant: {
                            select: {
                                id: true,
                                productId: true,
                                sku: true,
                                name: true,
                                uom: true,
                            },
                        },
                    },
                },
                createdAt: true,
                updatedAt: true,
            },
        });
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
                createdAt: true,
                updatedAt: true,
            },
        });
    }
}
