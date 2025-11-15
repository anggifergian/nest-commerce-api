import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateAddressDto } from '@application/address/dto/create-address.dto';
import { UpdateAddressDto } from '@application/address/dto/update-address.dto';
import { QueryAddressDto } from '@application/address/dto/query-address.dto';

@Injectable()
export class AddressRepository {
    constructor(private prisma: PrismaService) {}

    create(data: CreateAddressDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.address.create({ data });
    }

    update(id: string, data: UpdateAddressDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.address.update({ where: { id }, data });
    }

    unsetDefaultForUser(userId: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.address.updateMany({
            where: { userId, isDefault: true },
            data: { isDefault: false },
        });
    }

    findById(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.address.findUnique({ where: { id } });
    }

    findUserById(userId: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.user.findUnique({ where: { id: userId } });
    }

    findWarehouseById(warehouseId: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.warehouse.findUnique({ where: { id: warehouseId } });
    }

    findAll(query: QueryAddressDto) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.address.findMany({
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
            where: {
                ...(query.search && {
                    OR: [
                        {
                            label: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            line: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }),
            },
        });
    }
}
