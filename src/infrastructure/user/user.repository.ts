import { CreateUserDto } from '@application/user/dto/create-user.dto';
import { QueryUserDto } from '@application/user/dto/query-user.dto';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';
import { Prisma } from 'generated/prisma/client';

@Injectable()
export class UserRepository {
    constructor(private prisma: PrismaService) {}

    create(data: CreateUserDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.user.create({ data });
    }

    findById(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.user.findUnique({ where: { id } });
    }

    findByEmail(email: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.user.findUnique({ where: { email } });
    }

    findAll(query: QueryUserDto) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.user.findMany({
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
            where: {
                ...(query.search && {
                    OR: [
                        {
                            firstName: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            lastName: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            phone: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }),

                ...(query.email && {
                    email: { contains: query.email, mode: 'insensitive' },
                }),
            },
        });
    }
}
