import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { ProductVariantService } from './product-variant.service';
import { CreateProductVariantDto } from './dto/create-product-variant.dto';
import { UpdateProductVariantDto } from './dto/update-product-variant.dto';

@Controller('variants')
export class ProductVariantController {
    constructor(private productVariantService: ProductVariantService) {}

    @Get()
    findAll() {
        return this.productVariantService.findAll();
    }

    @Post()
    create(@Body() body: CreateProductVariantDto) {
        return this.productVariantService.create(body);
    }

    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) uuid: string,
        @Body() body: UpdateProductVariantDto,
    ) {
        return this.productVariantService.update(uuid, body);
    }
}
