import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { Request } from 'express';
import { Observable } from 'rxjs';

@Injectable()
export class XenditCallbackGuard implements CanActivate {
    constructor(private config: ConfigService) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const req: Request = context.switchToHttp().getRequest();
        const callbackToken = req.headers['x-callback-token'];
        const expectedToken = this.config.get<string>('XENDIT_CALLBACK_TOKEN');

        if (!callbackToken) {
            throw new UnauthorizedException('Missing XENDIT_CALLBACK_TOKEN');
        }

        if (callbackToken !== expectedToken) {
            throw new UnauthorizedException('Invalid XENDIT_CALLBACK_TOKEN');
        }

        return true;
    }
}
