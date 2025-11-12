import { MovementReferenceType, MovementType } from '@customTypes/stock.type';
import { Type } from 'class-transformer';
import {
    IsDateString,
    IsEnum,
    IsOptional,
    IsString,
    IsUUID,
} from 'class-validator';

export class QueryStockMovementDto {
    @IsOptional()
    @IsEnum(MovementType, { message: 'Invalid type' })
    type?: MovementType;

    @IsOptional()
    @IsEnum(MovementReferenceType, { message: 'Invalid reference type' })
    referenceType?: MovementReferenceType;

    @IsOptional()
    @IsUUID('4', { message: 'Invalid productVariantId' })
    productVariantId?: string;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @Type(() => Date)
    @IsDateString({ strictSeparator: true }, { message: 'Invalid from date' })
    fromDate?: Date;

    @IsOptional()
    @Type(() => Date)
    @IsDateString({ strictSeparator: true }, { message: 'Invalid to date' })
    toDate?: Date;

    @IsOptional()
    @Type(() => Number)
    limit?: number = 20;

    @IsOptional()
    @Type(() => Number)
    offset?: number = 0;
}
