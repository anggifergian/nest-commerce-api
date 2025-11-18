import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { AuthLoginDto } from '../dto/auth-login.dto';

import { UserRepository } from '@infrastructure/user/user.repository';

@Injectable()
export class ValidateEmailAndPasswordUseCase
    implements IUseCase<AuthLoginDto, { id: string; email: string }>
{
    constructor(private userRepo: UserRepository) {}

    async execute(input: AuthLoginDto): Promise<{ id: string; email: string }> {
        const user = await this.userRepo.findByEmail(input.email);
        if (!user) throw new UnauthorizedException('Account not found.');

        console.log('[UseCase] Login...', { user });

        if (!user.password)
            throw new UnauthorizedException('Invalid credentials.');

        const isMatch = await bcrypt.compare(input.password, user.password);
        if (!isMatch) throw new UnauthorizedException('Invalid credentials.');

        return { id: user.id, email: user.email };
    }
}
