import { Module } from '@nestjs/common';
import { WebhookController } from './webhook.controller';
import { ReceivePaymentWebhookUseCase } from '@application/payment/use-cases/receive-payment-webhook.use-case';
import { OrderRepository } from '@infrastructure/order/order.repository';
import { PaymentRepository } from '@infrastructure/payment/payment.repository';

@Module({
    providers: [ReceivePaymentWebhookUseCase, OrderRepository, PaymentRepository],
    controllers: [WebhookController],
})
export class WebhookModule {}
