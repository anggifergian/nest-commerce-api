import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { AuthJwtToken } from '@customTypes/auth/auth-token.type';

@Injectable()
export class AuthRepository {
    constructor(private jwtService: JwtService) {}

    signToken(data: AuthJwtToken) {
        return this.jwtService.signAsync(data);
    }
}
