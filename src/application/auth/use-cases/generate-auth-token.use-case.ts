import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { AuthRepository } from '@infrastructure/auth/auth.repository';

@Injectable()
export class GenerateAuthTokenUseCase
    implements
        IUseCase<
            { id: string; email: string },
            { access_token: string; id: string; email: string }
        >
{
    constructor(private authRepo: AuthRepository) {}

    async execute(input: {
        id: string;
        email: string;
    }): Promise<{ access_token: string; id: string; email: string }> {
        const token = await this.authRepo.signToken({ user_id: input.id });

        return {
            access_token: token,
            id: input.id,
            email: input.email,
        };
    }
}
