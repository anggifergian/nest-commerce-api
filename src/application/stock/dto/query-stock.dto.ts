import { Type } from 'class-transformer';
import { IsOptional, IsUUID } from 'class-validator';

export class QueryStockDto {
    @IsOptional()
    @IsUUID('4', { message: 'Invalid warehouse.' })
    warehouseId?: string;

    @IsOptional()
    @Type(() => Number)
    limit?: number = 20;

    @IsOptional()
    @Type(() => Number)
    offset?: number = 0;
}
