import { UnauthorizedException } from '@nestjs/common';
import { TokenExpiredError } from '@nestjs/jwt';
import { AuthGuard } from '@nestjs/passport';

export class PassportJwtGuard extends AuthGuard('jwt') {
    handleRequest<T>(err: any, user: T, info: any) {
        if (info instanceof TokenExpiredError) {
            throw new UnauthorizedException(
                'Token has expired, please login again',
            );
        }

        if (err || !user) {
            throw err || new UnauthorizedException('Invalid or missing token');
        }

        return user;
    }
}
