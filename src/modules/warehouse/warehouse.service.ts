import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';

@Injectable()
export class WarehouseService {
    constructor(private prisma: PrismaService) {}

    async create(payload: CreateWarehouseDto) {
        const existing = await this.prisma.warehouse.findUnique({
            where: { code: payload.code },
        });

        if (existing) {
            throw new BadRequestException('Warehouse already exists.');
        }

        return this.prisma.warehouse.create({
            data: payload,
        });
    }

    async update(id: string, payload: UpdateWarehouseDto) {
        // Update `code`
        if (payload.code) {
            const existing = await this.prisma.warehouse.findFirst({
                where: {
                    code: payload.code,
                    id: { not: id },
                },
            });

            if (existing) {
                throw new BadRequestException('Warehouse already exists.');
            }
        }

        return this.prisma.warehouse.update({
            where: { id },
            data: payload,
        });
    }

    async findAll() {
        return this.prisma.warehouse.findMany();
    }
}
