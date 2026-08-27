import { IsNumber, IsString } from 'class-validator';

export class PaymentOrderWebhookDto {
    @IsString()
    external_id: string;

    @IsString()
    status: string;

    @IsNumber()
    amount: number;

    @IsString()
    currency: string;

    @IsString()
    paid_at: string;

    @IsString()
    channel: string;
}
