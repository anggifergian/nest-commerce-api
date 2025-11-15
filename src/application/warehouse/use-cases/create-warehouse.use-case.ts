import { BadRequestException, Injectable } from '@nestjs/common';

import { CreateWarehouseDto } from '@application/warehouse/dto/create-warehouse.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';

import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';

@Injectable()
export class CreateWarehouseUseCase
    implements IUseCase<CreateWarehouseDto, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private warehouseRepo: WarehouseRepository,
    ) {}

    async execute(input: CreateWarehouseDto): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            const existing = await this.warehouseRepo.findByCode(
                input.code,
                tx,
            );

            if (existing)
                throw new BadRequestException('Warehouse already exist.');

            const warehouse = await this.warehouseRepo.create(input, tx);

            return {
                message: 'Create warehouse success',
                data: {
                    warehouse: warehouse.id,
                },
            };
        });
    }
}
