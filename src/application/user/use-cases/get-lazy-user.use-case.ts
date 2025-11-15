import { Injectable } from '@nestjs/common';

import { IApiResponse } from '@customTypes/common/api-response.interface';
import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryUserDto } from '../dto/query-user.dto';

import { UserRepository } from '@infrastructure/user/user.repository';

@Injectable()
export class GetLazyUserUseCase
    implements IUseCase<QueryUserDto, IApiResponse<any>>
{
    constructor(private userRepo: UserRepository) {}

    async execute(input: QueryUserDto): Promise<IApiResponse<any>> {
        const data = await this.userRepo.findAll(input);
        return { data };
    }
}
