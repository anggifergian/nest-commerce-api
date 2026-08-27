import { PaymentOrderWebhookDto } from '@application/payment/dto/payment-webhook.dto';
import { ReceivePaymentWebhookUseCase } from '@application/payment/use-cases/receive-payment-webhook.use-case';
import { XenditCallbackGuard } from '@infrastructure/payment/guards/xendit-callback.guard';
import { Body, Controller, Post, UseGuards } from '@nestjs/common';

@Controller('webhooks')
export class WebhookController {
    constructor(private receivePaymentWebhook: ReceivePaymentWebhookUseCase) {}

    @Post('shipping')
    handleShippingWebhook(@Body() _payload: any) {}

    @UseGuards(XenditCallbackGuard)
    @Post('payment/xendit')
    handlePaymentWebhook(@Body() body: PaymentOrderWebhookDto) {
        // [1] verify signature

        return this.receivePaymentWebhook.execute(body);
    }
}
