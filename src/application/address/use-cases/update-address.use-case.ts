import { Injectable, NotFoundException } from '@nestjs/common';

import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';
import { UpdateAddressDto } from '../dto/update-address.dto';

import { AddressRepository } from '@infrastructure/address/address.repository';

@Injectable()
export class UpdateAddressUseCase
    implements IUseCase<UpdateAddressDto & { id: string }, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private addressRepo: AddressRepository,
    ) {}

    execute(
        input: UpdateAddressDto & { id: string },
    ): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            const { id, ...rest } = input;

            const existing = await this.addressRepo.findById(id);
            if (!existing) throw new NotFoundException('Address not found');

            if (rest.isDefault && rest.userId) {
                await this.addressRepo.unsetDefaultForUser(rest.userId, tx);
            }

            const updated = await this.addressRepo.update(id, rest, tx);

            return {
                data: {
                    address: updated.id,
                },
            };
        });
    }
}
