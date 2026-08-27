import { Decimal } from '@customTypes/common/decimal.type';
import { Injectable } from '@nestjs/common';

import { PrismaService } from '@shared/db/prisma.service';
import { Prisma } from 'generated/prisma/client';

@Injectable()
export class OrderItemRepository {
    constructor(private prisma: PrismaService) {}

    create(
        data: {
            orderId: string;
            productVariantId: string;
            quantity: number;
            basePrice: Decimal;
            finalPrice: Decimal;
            subtotal: Decimal;
        }[],
        tx: Prisma.TransactionClient,
    ) {
        return tx.orderItem.createMany({ data });
    }

    findAllByOrder(orderId: string) {
        return this.prisma.orderItem.findMany({
            where: { orderId },
            select: {
                id: true,
                orderId: true,
                quantity: true,
                basePrice: true,
                finalPrice: true,
                subtotal: true,
                order: {
                    select: {
                        id: true,
                        orderNumber: true,
                        status: true,
                        totalAmount: true,
                    },
                },
                variant: {
                    select: {
                        id: true,
                        sku: true,
                        name: true,
                    },
                },
            },
        });
    }
}
