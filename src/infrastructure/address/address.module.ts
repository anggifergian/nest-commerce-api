import { Module } from '@nestjs/common';

import { AddressController } from './address.controller';
import { AddressRepository } from './address.repository';

import { GetLazyAddressUseCase } from '@application/address/use-cases/get-lazy-address.use-case';
import { CreateAddressUseCase } from '@application/address/use-cases/create-address.use-case';
import { UpdateAddressUseCase } from '@application/address/use-cases/update-address.use-case';

@Module({
    providers: [
        AddressRepository,

        GetLazyAddressUseCase,
        CreateAddressUseCase,
        UpdateAddressUseCase,
    ],
    controllers: [AddressController],
})
export class AddressModule {}
