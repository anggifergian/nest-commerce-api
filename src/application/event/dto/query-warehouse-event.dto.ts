import { WarehouseEventType } from 'generated/prisma/enums';

export class QueryWarehouseEventByTypeDto {
    startDate: Date;
    endDate: Date;
    type: WarehouseEventType;
}

export class QueryWarehouseEventByWarehouseDto extends QueryWarehouseEventByTypeDto {
    warehouseId: string;
}
