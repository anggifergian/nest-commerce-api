import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';

import { AuthLoginUseCase } from '@application/auth/use-cases/auth-login.use-case';

@Injectable()
export class PassportLocalStrategy extends PassportStrategy(Strategy) {
    constructor(private authLoginUseCase: AuthLoginUseCase) {
        super({
            usernameField: 'email',
            passwordField: 'password',
        });
    }

    async validate(email: string, password: string): Promise<any> {
        const user = await this.authLoginUseCase.execute({ email, password });
        if (!user) throw new UnauthorizedException('Invalid credentials');
        return user;
    }
}
