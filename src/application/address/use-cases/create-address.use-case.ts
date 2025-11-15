import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateAddressDto } from '../dto/create-address.dto';

import { AddressRepository } from '@infrastructure/address/address.repository';

@Injectable()
export class CreateAddressUseCase
    implements IUseCase<CreateAddressDto, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private addressRepo: AddressRepository,
    ) {}

    execute(input: CreateAddressDto): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            if (input.userId && input.warehouseId)
                throw new BadRequestException(
                    'Address cannot belong to both user & warehouse.',
                );

            if (!input.userId && !input.warehouseId)
                throw new BadRequestException(
                    'Address must belong to either a user or warehouse.',
                );

            if (input.userId) {
                const user = await this.addressRepo.findUserById(
                    input.userId,
                    tx,
                );
                if (!user) throw new NotFoundException(`User not found.`);
            }

            if (input.warehouseId) {
                const warehouse = await this.addressRepo.findWarehouseById(
                    input.warehouseId,
                    tx,
                );
                if (!warehouse)
                    throw new NotFoundException(`Warehouse not found.`);
            }

            const address = await this.addressRepo.create(input, tx);

            return {
                message: 'Create address success.',
                data: {
                    address: address.id,
                },
            };
        });
    }
}
