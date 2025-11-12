import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';
import { CreateUserBulkDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) {}

    async addUsers(data: CreateUserBulkDto) {
        const { users } = data;

        const result = await this.prisma.user.createMany({
            data: users,
            skipDuplicates: true,
        });

        console.log('addUsers...', result);

        return 'success';
    }

    async getAll() {
        const result = await this.prisma.user.findMany();

        return result;
    }
}
