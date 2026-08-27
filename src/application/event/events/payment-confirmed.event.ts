export class PaymentConfirmedEvent {
    constructor(public readonly orderId: string) {}
}
