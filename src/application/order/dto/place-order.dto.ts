import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, Min, IsArray, ValidateNested, ArrayMinSize, IsString } from 'class-validator';

export class OrderItemDto {
    @IsNotEmpty()
    @IsString()
    sku!: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(1)
    quantity!: number;
}

export class PlaceOrderDto {
    @IsNotEmpty()
    @IsString()
    destination!: string;

    @IsNotEmpty()
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => OrderItemDto)
    items!: OrderItemDto[];
}
