import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryAddressDto } from '../dto/query-address.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';

import { AddressRepository } from '@infrastructure/address/address.repository';

@Injectable()
export class GetLazyAddressUseCase
    implements IUseCase<QueryAddressDto, IApiResponse<any>>
{
    constructor(private addressRepo: AddressRepository) {}

    async execute(input: QueryAddressDto): Promise<IApiResponse<any>> {
        const data = await this.addressRepo.findAll(input);
        return { data };
    }
}
