import { WarehouseEventType } from '@customTypes/common/order-event.type';
import {
    IsEnum,
    IsObject,
    IsOptional,
    IsString,
    IsUUID,
} from 'class-validator';

export class CreateWarehouseEventDto {
    @IsUUID()
    warehouseId: string;

    @IsEnum(WarehouseEventType)
    type: WarehouseEventType;

    @IsOptional()
    @IsString()
    referenceId?: string;

    @IsOptional()
    @IsObject()
    metadata?: Record<string, any>;
}
