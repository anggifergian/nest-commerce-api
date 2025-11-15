import { Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { UpdateProductDto } from '../dto/update-product.dto';
import { IApiResponse } from '@customTypes/common/api-response.interface';
import { PrismaService } from '@shared/db/prisma.service';

import { ProductRepository } from '@infrastructure/product/product.repository';

@Injectable()
export class UpdateProductUseCase
    implements IUseCase<UpdateProductDto & { id: string }, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private productRepo: ProductRepository,
    ) {}

    execute(
        input: UpdateProductDto & { id: string },
    ): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            const { id, ...rest } = input;

            const existing = await this.productRepo.findById(id, tx);
            if (!existing) throw new NotFoundException('Product not found.');

            const product = await this.productRepo.update(id, rest, tx);

            return {
                data: {
                    product: product.id,
                },
            };
        });
    }
}
