import { Injectable } from '@nestjs/common';

@Injectable()
export class WebhookService {
    processPaymentEvent(_payload: unknown) {}
}
