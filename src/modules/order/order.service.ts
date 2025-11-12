import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';

@Injectable()
export class OrderService {
    constructor(private prisma: PrismaService) {}
}
