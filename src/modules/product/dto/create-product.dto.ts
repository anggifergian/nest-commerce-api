import {
    IsNotEmpty,
    IsString,
    MaxLength,
    IsOptional,
    IsBoolean,
} from 'class-validator';

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    name: string;

    @IsOptional()
    @IsString()
    @MaxLength(2000)
    description?: string;

    @IsOptional()
    @IsString()
    @MaxLength(100)
    category?: string;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;
}
