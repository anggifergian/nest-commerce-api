import { Module } from '@nestjs/common';
import { OrderItemRepository } from './order-item.repository';

@Module({
    providers: [OrderItemRepository],
})
export class OrderItemModule {}
