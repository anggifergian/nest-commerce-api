import { WarehouseEventType } from '@customTypes/common/order-event.type';
import { IsEnum, IsNotEmpty, IsObject, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateWarehouseEventDto {
    @IsUUID()
    warehouseId!: string;

    @IsEnum(WarehouseEventType)
    type!: WarehouseEventType;

    @IsNotEmpty()
    @IsString()
    orderId!: string;

    @IsOptional()
    @IsObject()
    metadata?: Record<string, any>;
}
