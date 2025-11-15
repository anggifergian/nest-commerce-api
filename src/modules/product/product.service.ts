import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateProductDto } from '../../application/product/dto/create-product.dto';
import { UpdateProductDto } from '../../application/product/dto/update-product.dto';

@Injectable()
export class ProductService {
    constructor(private prisma: PrismaService) {}

    async create(payload: CreateProductDto) {
        return this.prisma.product.create({
            data: payload,
        });
    }

    async findAll() {
        return this.prisma.product.findMany();
    }

    async findOne(id: string) {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new NotFoundException('Product not found.');
        }

        return product;
    }

    async update(id: string, payload: UpdateProductDto) {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new NotFoundException('Product not found.');
        }

        return this.prisma.product.update({
            where: { id },
            data: payload,
        });
    }

    async remove(id: string) {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new NotFoundException('Product not found.');
        }

        await this.prisma.product.update({
            where: { id },
            data: { isActive: false },
        });

        return {
            message: 'Deleted successfully',
        };
    }
}
