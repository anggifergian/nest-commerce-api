import { Type } from 'class-transformer';
import {
    IsJSON,
    IsNumber,
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
} from 'class-validator';

export class CreateProductVariantDto {
    @IsUUID()
    productId: string;

    @IsString()
    @MaxLength(50)
    sku: string;

    @IsString()
    @MaxLength(255)
    name: string;

    @IsNumber({ maxDecimalPlaces: 2 })
    @Type(() => Number)
    price: number;

    @IsNumber()
    @Type(() => Number)
    weight: number; // grams

    @IsOptional()
    @IsJSON()
    attributes?: Record<string, any>;
}
