import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';
import { AuthRepository } from './auth.repository';
import { PassportLocalStrategy } from './strategies/passport-local.strategy';
import { PassportJwtStrategy } from './strategies/passport-jwt.strategy';

import { GenerateAuthTokenUseCase } from '@application/auth/use-cases/generate-auth-token.use-case';
import { ValidateEmailAndPasswordUseCase } from '@application/auth/use-cases/validate-email-and-password.use-case';
import { UserRepository } from '@infrastructure/user/user.repository';

@Module({
    imports: [
        JwtModule.registerAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_ACCESS_SECRET'),
                signOptions: {
                    expiresIn: configService.get('JWT_ACCESS_EXPIRES_IN', '1h'),
                },
            }),
        }),
    ],
    providers: [
        AuthRepository,
        UserRepository,
        PassportLocalStrategy,
        PassportJwtStrategy,

        ValidateEmailAndPasswordUseCase,
        GenerateAuthTokenUseCase,
    ],
    controllers: [AuthController],
})
export class AuthModule {}
