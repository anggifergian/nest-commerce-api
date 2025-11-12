import {
    IsBoolean,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUUID,
    MaxLength,
} from 'class-validator';

export class CreateAddressDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    province: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    city: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    district: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(20)
    postalCode: string;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    label?: string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    line?: string;

    @IsOptional()
    @IsString()
    @MaxLength(20)
    phone?: string;

    @IsOptional()
    @IsBoolean()
    isDefault?: boolean;

    @IsOptional()
    @IsUUID()
    userId?: string;

    @IsOptional()
    @IsUUID()
    warehouseId?: string;
}
