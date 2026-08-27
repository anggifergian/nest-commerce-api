import { Body, Controller, Get, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';
import { QueryProductDto } from '@catalog/application/queries/product/dto/query-product.dto';
import { CreateProductDto } from '@catalog/application/commands/product/dto/create-product.dto';
import { UpdateProductDto } from '@catalog/application/commands/product/dto/update-product.dto';
import { GetLazyProductQuery } from '@catalog/application/queries/product/get-lazy-product.query';
import { GetDetailProductQuery } from '@catalog/application/queries/product/get-detail-product.query';
import { CreateProductCommand } from '@catalog/application/commands/product/create-product.command';
import { UpdateProductCommand } from '@catalog/application/commands/product/update-product.command';

import { RenameProductOptionDto } from '@catalog/application/commands/product/dto/rename-product-option.dto';
import { RenameOptionValueDto } from '@catalog/application/commands/product/dto/rename-option-value.dto';
import { GetProductOptionsQuery } from '@catalog/application/queries/product/get-product-options.query';
import { BulkAddProductOptionsDto } from '@catalog/application/commands/product/dto/bulk-add-product-options.dto';
import { BulkAddProductOptionsCommand } from '@catalog/application/commands/product/bulk-add-product-options.command';
import { AddProductOptionCommand } from '@catalog/application/commands/product/add-product-option.command';
import { RenameProductOptionCommand } from '@catalog/application/commands/product/rename-product-option.command';
import { RenameOptionValueCommand } from '@catalog/application/commands/product/rename-option-value.command';
import { AddProductVariantCommand } from '@catalog/application/commands/product/add-product-variant.command';
import { AddProductVariantDto } from '@catalog/application/commands/product/dto/add-product-variant.dto';

@UseGuards(PassportJwtGuard)
@Controller('products')
export class ProductHandler {
    constructor(
        private getLazyProductQuery: GetLazyProductQuery,
        private getDetailProductQuery: GetDetailProductQuery,
        private createProductCommand: CreateProductCommand,
        private updateProductCommand: UpdateProductCommand,
        private getProductOptionsQuery: GetProductOptionsQuery,
        private addProductOptionCommand: AddProductOptionCommand,
        private bulkAddProductOptionsCommand: BulkAddProductOptionsCommand,
        private renameProductOptionCommand: RenameProductOptionCommand,
        private renameOptionValueCommand: RenameOptionValueCommand,
        private addProductVariantCommand: AddProductVariantCommand,
    ) {}

    @Get()
    findAll(@Query() query: QueryProductDto) {
        return this.getLazyProductQuery.execute(query);
    }

    @Get(':id')
    findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.getDetailProductQuery.execute({ id });
    }

    @Post()
    create(@Body() body: CreateProductDto) {
        return this.createProductCommand.execute(body);
    }

    @Patch(':id')
    update(@Param('id', new ParseUUIDPipe()) id: string, @Body() body: UpdateProductDto) {
        return this.updateProductCommand.execute({ ...body, id });
    }

    @Get(':productId/options')
    getOptions(@Param('productId', new ParseUUIDPipe()) productId: string) {
        return this.getProductOptionsQuery.execute(productId);
    }

    // @Post(':productId/options')
    // addOption(
    //     @Param('productId', new ParseUUIDPipe()) productId: string,
    //     @Body() body: AddProductOptionDto,
    // ) {
    //     return this.addProductOptionCommand.execute({ ...body, productId });
    // }

    @Post(':productId/options')
    bulkAddOptions(@Param('productId', new ParseUUIDPipe()) productId: string, @Body() body: BulkAddProductOptionsDto) {
        return this.bulkAddProductOptionsCommand.execute({
            ...body,
            productId,
        });
    }

    @Patch(':productId/options/:optionId')
    renameOption(
        @Param('productId', new ParseUUIDPipe()) productId: string,
        @Param('optionId', new ParseUUIDPipe()) optionId: string,
        @Body() body: RenameProductOptionDto,
    ) {
        return this.renameProductOptionCommand.execute({
            ...body,
            productId,
            optionId,
        });
    }

    @Patch(':productId/options/:optionId/values/:valueId')
    renameOptionValue(
        @Param('optionId', new ParseUUIDPipe()) optionId: string,
        @Param('valueId', new ParseUUIDPipe()) valueId: string,
        @Body() body: RenameOptionValueDto,
    ) {
        return this.renameOptionValueCommand.execute({
            ...body,
            optionId,
            valueId,
        });
    }

    @Post(':productId/variants')
    addVariant(@Param('productId', new ParseUUIDPipe()) productId: string, @Body() body: AddProductVariantDto) {
        return this.addProductVariantCommand.execute({ productId, ...body });
    }
}
