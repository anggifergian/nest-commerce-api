import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import { PaymentChannel } from '@customTypes/payment/payment-channel.type';
import { PaymentStatus } from '@customTypes/payment/payment-status.type';
import { PrismaService } from '@shared/db/prisma.service';

@Injectable()
export class PaymentRepository {
    constructor(private prisma: PrismaService) {}

    markPending(
        data: {
            orderId: string;
            channel: PaymentChannel;
            type: string;
            gateway: string;
            method?: string;
            amount: string;
            attemptNo: number;
            externalId: string;
        },
        tx: Prisma.TransactionClient,
    ) {
        return tx.orderPayment.create({
            data: { ...data, status: PaymentStatus.PENDING },
        });
    }

    private updateStatus(
        data: {
            paymentId: string;
            paidAt?: string;
            failedAt?: string;
        },
        status: PaymentStatus,
        tx: Prisma.TransactionClient,
    ) {
        return tx.orderPayment.update({
            where: { id: data.paymentId },
            data: { ...data, status },
        });
    }

    markPaid(paymentId: string, tx: Prisma.TransactionClient) {
        return this.updateStatus({ paymentId, paidAt: new Date().toISOString() }, PaymentStatus.PAID, tx);
    }

    markFailed(paymentId: string, tx: Prisma.TransactionClient) {
        return this.updateStatus({ paymentId, failedAt: new Date().toISOString() }, PaymentStatus.FAILED, tx);
    }

    markExpired(paymentId: string, tx: Prisma.TransactionClient) {
        return this.updateStatus({ paymentId, failedAt: new Date().toISOString() }, PaymentStatus.EXPIRED, tx);
    }

    findForReceivePaymentUseCase(externalId: string) {
        return this.prisma.orderPayment.findFirst({
            where: { externalId },
            select: { status: true, amount: true, id: true, orderId: true },
        });
    }

    findLastAttempt(data: { orderId: string }, tx: Prisma.TransactionClient) {
        return tx.orderPayment.findFirst({
            where: { orderId: data.orderId },
            orderBy: { attemptNo: 'desc' },
            select: { attemptNo: true },
        });
    }
}
