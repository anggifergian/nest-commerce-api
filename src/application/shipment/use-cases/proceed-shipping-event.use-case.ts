import { WarehouseEventType } from '@customTypes/common/order-event.type';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { OrderRepository } from '@infrastructure/order/order.repository';
import { WarehouseEventRepository } from '@infrastructure/warehouse/warehouse-event.repository';

export class ProceedShippingEventUseCase implements IUseCase<string, { success: boolean }> {
    constructor(
        private orderRepo: OrderRepository,
        private warehouseEventRepo: WarehouseEventRepository,
    ) {}

    async execute(input: string): Promise<{ success: boolean }> {
        // await this.orderRepo.updateStatus({ orderId: '', status });

        await this.warehouseEventRepo.create({
            orderId: '',
            warehouseId: '',
            type: WarehouseEventType.ORDER_FULFILLED,
            metadata: { input },
        });

        return { success: true };
    }
}
