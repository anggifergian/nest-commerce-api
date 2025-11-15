import {
    IsEnum,
    IsInt,
    IsOptional,
    IsString,
    IsUUID,
    Min,
} from 'class-validator';

import { MovementReferenceType } from '@customTypes/stock/stock.type';

export class CreateStockMovementDto {
    @IsUUID()
    warehouseId: string;

    @IsUUID()
    productVariantId: string;

    @IsInt()
    @Min(1)
    quantity: number;

    @IsOptional()
    @IsString()
    referenceId?: string;

    @IsOptional()
    @IsEnum(MovementReferenceType)
    referenceType?: MovementReferenceType;

    @IsOptional()
    @IsString()
    notes?: string;

    @IsOptional()
    @IsUUID()
    performedBy?: string;
}
