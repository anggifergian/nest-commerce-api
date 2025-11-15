import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateAddressDto } from '../../application/address/dto/create-address.dto';

@Injectable()
export class AddressService {
    constructor(private prisma: PrismaService) {}

    async createAddress(createAddressDto: CreateAddressDto) {
        if (createAddressDto.userId && createAddressDto.warehouseId)
            throw new BadRequestException(
                'Address cannot belong to both user & warehouse.',
            );

        if (!createAddressDto.userId && !createAddressDto.warehouseId)
            throw new BadRequestException(
                'Address must belong to either a user or warehouse.',
            );

        if (createAddressDto.userId) {
            const user = await this.prisma.user.findUnique({
                where: { id: createAddressDto.userId },
            });
            if (!user) throw new NotFoundException(`User not found.`);
        }

        if (createAddressDto.warehouseId) {
            const warehouse = await this.prisma.warehouse.findUnique({
                where: { id: createAddressDto.warehouseId },
            });
            if (!warehouse) throw new NotFoundException(`Warehouse not found.`);
        }

        return this.prisma.address.create({
            data: createAddressDto,
        });
    }

    async getAll() {
        const result = await this.prisma.address.findMany();

        return result;
    }
}
