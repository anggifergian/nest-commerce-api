import { Type } from 'class-transformer';
import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Min, ValidateNested } from 'class-validator';

export class SelectedOptionDto {
    @IsString()
    @IsNotEmpty()
    optionCode!: string;

    @IsString()
    @IsNotEmpty()
    value!: string;
}

export class AddProductVariantDto {
    @IsNotEmpty()
    @IsString()
    sku!: string;

    @IsNotEmpty()
    @IsString()
    name!: string;

    @IsNotEmpty()
    @IsString()
    uom!: string;

    @IsNumber()
    @Min(0)
    price!: number;

    @IsNumber()
    @Min(0)
    weight!: number;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => SelectedOptionDto)
    selectedOptions?: SelectedOptionDto[];
}
