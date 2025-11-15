import { CreateProductDto } from '@application/product/dto/create-product.dto';
import { QueryProductDto } from '@application/product/dto/query-product.dto';
import { UpdateProductDto } from '@application/product/dto/update-product.dto';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';
import { Prisma } from 'generated/prisma/client';

@Injectable()
export class ProductRepository {
    constructor(private prisma: PrismaService) {}

    create(data: CreateProductDto) {
        return this.prisma.product.create({ data });
    }

    update(id: string, data: UpdateProductDto, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.product.update({ where: { id }, data });
    }

    findById(id: string, tx?: Prisma.TransactionClient) {
        const db = tx ?? this.prisma;
        return db.product.findUnique({ where: { id } });
    }

    findAll(query: QueryProductDto) {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        return this.prisma.product.findMany({
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
            where: {
                ...(query.search && {
                    OR: [
                        {
                            name: {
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
