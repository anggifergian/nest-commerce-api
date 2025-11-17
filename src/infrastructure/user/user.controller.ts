import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';

import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';

import { QueryUserDto } from '@application/user/dto/query-user.dto';
import { CreateUserDto } from '@application/user/dto/create-user.dto';

import { GetLazyUserUseCase } from '@application/user/use-cases/get-lazy-user.use-case';
import { CreateUserUseCase } from '@application/user/use-cases/create-user.use-case';

@UseGuards(PassportJwtGuard)
@Controller('users')
export class UserController {
    constructor(
        private getLazyUserUseCase: GetLazyUserUseCase,
        private createUserUseCase: CreateUserUseCase,
    ) {}

    @Get()
    getAll(@Query() query: QueryUserDto) {
        return this.getLazyUserUseCase.execute(query);
    }

    @Post()
    addUsers(@Body() body: CreateUserDto) {
        return this.createUserUseCase.execute(body);
    }
}
