import { BadRequestException, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { OrderStatus } from '@customTypes/order/order-status.type';
import { PrismaService } from '@shared/db/prisma.service';
import { PaymentOrderWebhookDto } from '../dto/payment-webhook.dto';
import { OrderRepository } from '@infrastructure/order/order.repository';
import { PaymentRepository } from '@infrastructure/payment/payment.repository';
import { PaymentConfirmedEvent } from '@application/event/events/payment-confirmed.event';
import { PaymentFailedEvent } from '@application/event/events/payment-failed.event';

@Injectable()
export class ReceivePaymentWebhookUseCase implements IUseCase<PaymentOrderWebhookDto, { received: boolean }> {
    constructor(
        private eventEmitter: EventEmitter2,
        private prisma: PrismaService,
        private orderRepo: OrderRepository,
        private paymentRepo: PaymentRepository,
    ) {}

    async execute(input: PaymentOrderWebhookDto): Promise<{ received: boolean }> {
        const payment = await this.paymentRepo.findForReceivePaymentUseCase(input.external_id);

        if (!payment) {
            return { received: true };
        }

        if (['failed', 'expired'].includes(input.status.toLowerCase())) {
            await this.prisma.$transaction(async (tx) => {
                await this.paymentRepo.markPaid(payment.id, tx);
                await this.orderRepo.markPaid(payment.orderId, tx);
            });

            const event = new PaymentFailedEvent(payment.orderId);
            this.eventEmitter.emit('payment.failed', event);

            return { received: true };
        }

        if (payment.status === OrderStatus.PAID) {
            return { received: true };
        }

        if (!payment.amount.equals(input.amount)) {
            throw new BadRequestException('Amount mismatch');
        }

        await this.prisma.$transaction(async (tx) => {
            await this.paymentRepo.markPaid(payment.id, tx);
            await this.orderRepo.markPaid(payment.orderId, tx);
        });

        const event = new PaymentConfirmedEvent(payment.orderId);
        this.eventEmitter.emit('payment.paid', event);

        return { received: true };
    }
}
