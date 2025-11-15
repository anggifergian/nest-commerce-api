import { BadRequestException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateUserDto } from '../dto/create-user.dto';

import { UserRepository } from '@infrastructure/user/user.repository';

@Injectable()
export class CreateUserUseCase
    implements IUseCase<CreateUserDto, IApiResponse<any>>
{
    constructor(
        private prisma: PrismaService,
        private userRepo: UserRepository,
    ) {}

    execute(input: CreateUserDto): Promise<IApiResponse<any>> {
        return this.prisma.$transaction(async (tx) => {
            const existing = await this.userRepo.findByEmail(input.email, tx);
            if (existing) throw new BadRequestException('Email already taken');

            let hashedPassword = '';
            if (input.password) {
                hashedPassword = await bcrypt.hash(input.password, 10);
            }

            const user = await this.userRepo.create({
                ...input,
                password: hashedPassword,
            });

            return {
                message: 'Create user success',
                data: user.id,
            };
        });
    }
}
