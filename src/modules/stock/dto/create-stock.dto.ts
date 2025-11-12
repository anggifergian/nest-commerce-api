import {
    IsInt,
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
    Min,
} from 'class-validator';

export class CreateStockDto {
    @IsUUID()
    warehouseId: string;

    @IsUUID()
    productVariantId: string;

    @IsInt()
    @Min(0)
    @IsOptional()
    quantity: number = 0;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    referenceId?: string;
}
