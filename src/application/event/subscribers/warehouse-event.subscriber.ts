import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';

import { WAREHOUSE_EVENT_OCCURRED } from '@customTypes/common/order-event.type';
import { CreateWarehouseEventDto } from '../dto/create-warehouse-event.dto';
import { WarehouseEventRepository } from '@infrastructure/warehouse/warehouse-event.repository';
import { PaymentConfirmedEvent } from '../events/payment-confirmed.event';

@Injectable()
export class WarehouseEventSubscriber {
    constructor(private warehouseEventRepo: WarehouseEventRepository) {}

    @OnEvent(WAREHOUSE_EVENT_OCCURRED)
    handleOrderAssigned(data: CreateWarehouseEventDto) {
        return this.warehouseEventRepo.create(data);
    }

    @OnEvent('payment.paid')
    notifyWarehouse(event: PaymentConfirmedEvent) {
        console.log('Warehouse Notify...', event);
    }
}
