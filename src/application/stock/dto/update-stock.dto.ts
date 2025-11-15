import {
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';
import {
    MovementReferenceType,
    MovementType,
} from '@customTypes/stock/stock.type';

export class UpdateStockDto {
    @IsNotEmpty()
    @IsEnum(MovementType)
    type: MovementType;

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
}
