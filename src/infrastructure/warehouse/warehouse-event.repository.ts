import { Injectable } from '@nestjs/common';

import { PrismaService } from '@shared/db/prisma.service';
import { CreateWarehouseEventDto } from '@application/event/dto/create-warehouse-event.dto';
import {
    QueryWarehouseEventByTypeDto,
    QueryWarehouseEventByWarehouseDto,
} from '@application/event/dto/query-warehouse-event.dto';

@Injectable()
export class WarehouseEventRepository {
    constructor(private prisma: PrismaService) {}

    create(data: CreateWarehouseEventDto) {
        return this.prisma.warehouseEvent.create({
            data,
        });
    }

    groupByType(data: QueryWarehouseEventByTypeDto) {
        return this.prisma.warehouseEvent.groupBy({
            by: ['warehouseId'],
            where: {
                type: data.type,
                happenedAt: { gte: data.startDate, lte: data.endDate },
            },
        });
    }

    findAllByWarehouse(data: QueryWarehouseEventByWarehouseDto) {
        return this.prisma.warehouseEvent.findMany({
            where: {
                warehouseId: data.warehouseId,
                type: data.type,
                happenedAt: { gte: data.startDate, lte: data.endDate },
            },
            select: {
                metadata: true,
                happenedAt: true,
            },
        });
    }
}
