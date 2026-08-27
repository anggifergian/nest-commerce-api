import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { AddProductOptionDto } from './add-product-option.dto';

export class BulkAddProductOptionsDto {
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => AddProductOptionDto)
    options!: AddProductOptionDto[];
}
