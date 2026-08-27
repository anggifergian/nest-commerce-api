import {
    IsNotEmpty,
    IsString,
    MaxLength,
    IsOptional,
    IsBoolean,
    IsUUID,
    ValidateNested,
    IsArray,
} from 'class-validator';
import { AddProductOptionDto } from './add-product-option.dto';
import { Type } from 'class-transformer';
import { AddProductVariantDto } from './add-product-variant.dto';

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    name!: string;

    @IsUUID()
    categoryId!: string;

    @IsOptional()
    @IsString()
    @MaxLength(2000)
    description?: string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AddProductOptionDto)
    options?: AddProductOptionDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AddProductVariantDto)
    variants?: AddProductVariantDto[];
}
