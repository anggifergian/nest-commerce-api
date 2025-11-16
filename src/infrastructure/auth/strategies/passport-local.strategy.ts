import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';

import { ValidateEmailAndPasswordUseCase } from '@application/auth/use-cases/validate-email-and-password.use-case';

@Injectable()
export class PassportLocalStrategy extends PassportStrategy(Strategy) {
    constructor(
        private validateEmailAndPasswordUseCase: ValidateEmailAndPasswordUseCase,
    ) {
        super({
            usernameField: 'email',
            passwordField: 'password',
        });
    }

    async validate(email: string, password: string): Promise<any> {
        const user = await this.validateEmailAndPasswordUseCase.execute({
            email,
            password,
        });
        if (!user) throw new UnauthorizedException('Invalid credentials');
        return user;
    }
}
