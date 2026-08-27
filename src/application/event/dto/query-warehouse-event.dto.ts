import { WarehouseEventType } from '@customTypes/common/order-event.type';

export class QueryWarehouseEventByTypeDto {
    startDate: Date;
    endDate: Date;
    type: WarehouseEventType;
}

export class QueryWarehouseEventByWarehouseDto extends QueryWarehouseEventByTypeDto {
    warehouseId: string;
}
