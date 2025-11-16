import { Module } from '@nestjs/common';

import { AuthController } from './auth.controller';
import { PassportLocalStrategy } from './strategies/passport-local.strategy';
import { UserRepository } from '@infrastructure/user/user.repository';
import { AuthLoginUseCase } from '@application/auth/use-cases/auth-login.use-case';

@Module({
    providers: [UserRepository, PassportLocalStrategy, AuthLoginUseCase],
    controllers: [AuthController],
})
export class AuthModule {}
