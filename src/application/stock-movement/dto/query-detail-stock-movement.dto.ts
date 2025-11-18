import { Type } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class QueryDetailStockMovementDto {
    @IsOptional()
    @IsString()
    @MaxLength(255)
    reference?: string;

    @IsOptional()
    @Type(() => Number)
    limit?: number = 20;

    @IsOptional()
    @Type(() => Number)
    offset?: number = 0;
}
