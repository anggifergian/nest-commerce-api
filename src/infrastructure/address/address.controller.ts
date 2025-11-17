import {
    Body,
    Controller,
    Get,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
    Query,
    UseGuards,
} from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';

import { QueryAddressDto } from '@application/address/dto/query-address.dto';
import { CreateAddressDto } from '@application/address/dto/create-address.dto';
import { UpdateAddressDto } from '@application/address/dto/update-address.dto';

import { GetLazyAddressUseCase } from '@application/address/use-cases/get-lazy-address.use-case';
import { CreateAddressUseCase } from '@application/address/use-cases/create-address.use-case';
import { UpdateAddressUseCase } from '@application/address/use-cases/update-address.use-case';

@UseGuards(PassportJwtGuard)
@Controller('addresses')
export class AddressController {
    constructor(
        private getLazyAddressUseCase: GetLazyAddressUseCase,
        private createAddressUseCase: CreateAddressUseCase,
        private updateAddressUseCase: UpdateAddressUseCase,
    ) {}

    @Get()
    getAll(@Query() query: QueryAddressDto) {
        return this.getLazyAddressUseCase.execute(query);
    }

    @Post()
    create(@Body() body: CreateAddressDto) {
        return this.createAddressUseCase.execute(body);
    }

    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body() body: UpdateAddressDto,
    ) {
        return this.updateAddressUseCase.execute({ ...body, id });
    }
}
