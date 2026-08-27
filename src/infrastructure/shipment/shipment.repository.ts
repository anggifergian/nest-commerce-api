import { ShipmentStatus } from '@customTypes/shipment/shipment-status.type';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/db/prisma.service';

@Injectable()
export class ShipmentRepository {
    constructor(private prisma: PrismaService) {}

    create(data: {
        orderId: string;
        warehouseId: string;
        originAddressId: string;
        destinationId: string;
        courier: string;
        createdBy: string;
        serviceType: string;
        status: ShipmentStatus;
        trackingNo?: string;
        rate?: number;
        estimatedDate?: Date;
        notes?: string;
    }) {
        return this.prisma.orderShipment.create({ data });
    }

    updateStatus(data: { id: string; status: ShipmentStatus }) {
        return this.prisma.orderShipment.update({
            data: { status: data.status },
            where: { id: data.id },
        });
    }

    findById(id: string) {
        return this.prisma.orderShipment.findFirst({ where: { id } });
    }
}
