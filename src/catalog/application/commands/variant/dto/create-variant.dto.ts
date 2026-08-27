import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { ProductVariantStatus } from '@customTypes/product/product-status.type';

export class CreateVariantDto {
    @IsUUID()
    productId!: string;

    @IsString()
    @MaxLength(50)
    sku!: string;

    @IsString()
    @MaxLength(255)
    name!: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @Type(() => Number)
    price!: number;

    @IsNumber()
    @Type(() => Number)
    weight!: number;

    @IsOptional()
    @IsEnum(ProductVariantStatus)
    status?: ProductVariantStatus;
}
