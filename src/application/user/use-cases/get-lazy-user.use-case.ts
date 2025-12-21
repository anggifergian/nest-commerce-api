import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryUserDto } from '../dto/query-user.dto';

import { UserRepository } from '@infrastructure/user/user.repository';

@Injectable()
export class GetLazyUserUseCase implements IUseCase<QueryUserDto, any> {
    constructor(private userRepo: UserRepository) {}

    async execute(input: QueryUserDto): Promise<any> {
        const data = await this.userRepo.findAll(input);
        return data;
    }
}
