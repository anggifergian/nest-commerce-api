import { Type } from 'class-transformer';
import {
    ArrayMinSize,
    IsArray,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUUID,
    Min,
    ValidateNested,
} from 'class-validator';

export class StockUpdateItemDto {
    @IsUUID()
    productVariantId: string;

    @IsInt()
    @Min(0)
    quantity: number;

    @IsOptional()
    @IsString()
    notes?: string;
}

export class BulkStockUpdateDto {
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => StockUpdateItemDto)
    updates: StockUpdateItemDto[];

    @IsNotEmpty()
    @IsUUID()
    warehouseId: string;
}
