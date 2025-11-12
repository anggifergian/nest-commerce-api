import { Body, Controller, Get, Post } from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';

@Controller('addresses')
export class AddressController {
    constructor(private addressService: AddressService) {}

    @Get('/')
    getAll() {
        return this.addressService.getAll();
    }

    @Post('/')
    createNew(@Body() body: CreateAddressDto) {
        return this.addressService.createAddress(body);
    }
}
