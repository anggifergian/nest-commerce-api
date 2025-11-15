import { Module } from '@nestjs/common';

import { UserController } from './user.controller';
import { UserRepository } from './user.repository';

import { GetLazyUserUseCase } from '@application/user/use-cases/get-lazy-user.use-case';
import { CreateUserUseCase } from '@application/user/use-cases/create-user.use-case';

@Module({
    providers: [UserRepository, GetLazyUserUseCase, CreateUserUseCase],
    controllers: [UserController],
})
export class UserModule {}
