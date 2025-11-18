import { Controller, HttpCode, Post, Request, UseGuards } from '@nestjs/common';
import { Request as ExpressReq } from 'express';

import { PassportLocalGuard } from './guards/passport-local.guard';
import { GenerateAuthTokenUseCase } from '@application/auth/use-cases/generate-auth-token.use-case';

@Controller('auth')
export class AuthController {
    constructor(private generateAuthTokenUseCase: GenerateAuthTokenUseCase) {}

    @HttpCode(200)
    @UseGuards(PassportLocalGuard)
    @Post('login')
    login(@Request() req: ExpressReq) {
        const user = req.user! as { id: string; email: string };
        return this.generateAuthTokenUseCase.execute({
            id: user['id'],
            email: user['email'],
        });
    }
}
