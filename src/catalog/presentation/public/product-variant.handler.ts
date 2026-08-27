import { Controller, Get, Param, ParseUUIDPipe, Query, UseGuards } from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';
import { ProductVariantResponseMapper } from '@presentation/mappers/product-variant-response.mapper';
import { QueryVariantDto } from '@catalog/application/queries/variant/dto/query-variant.dto';
import { GetLazyVariantQuery } from '@catalog/application/queries/variant/get-lazy-variant.query';
import { GetDetailVariantQuery } from '@catalog/application/queries/variant/get-detail-variant.query';

@UseGuards(PassportJwtGuard)
@Controller('variants')
export class ProductVariantHandler {
    constructor(
        private getLazyVariantQuery: GetLazyVariantQuery,
        private getDetailVariantQuery: GetDetailVariantQuery,
    ) {}

    @Get()
    async findAll(@Query() query: QueryVariantDto) {
        const { data, meta } = await this.getLazyVariantQuery.execute(query);
        return {
            data: ProductVariantResponseMapper.list(data),
            meta,
        };
    }

    @Get(':id')
    async detail(@Param('id', new ParseUUIDPipe()) id: string) {
        const data = await this.getDetailVariantQuery.execute({ id });
        return ProductVariantResponseMapper.detail(data);
    }
}
