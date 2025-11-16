import { Controller, HttpCode, Post, Request, UseGuards } from '@nestjs/common';
import { Request as ExpressReq } from 'express';

import { PassportLocalGuard } from './guards/passport-local.guard';

@Controller('auth')
export class AuthController {
    constructor() {}

    @HttpCode(200)
    @UseGuards(PassportLocalGuard)
    @Post('login')
    login(@Request() req: ExpressReq) {
        return { user: { ...req.user } };
    }
}
