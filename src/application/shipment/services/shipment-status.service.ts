import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { ShipmentStatus } from '@customTypes/shipment/shipment-status.type';
import { ShipmentRepository } from '@infrastructure/shipment/shipment.repository';

const ShipmentStatusTransition: Record<ShipmentStatus, readonly ShipmentStatus[]> = {
    PENDING: [ShipmentStatus.FULFILLING, ShipmentStatus.CANCELLED],
    FULFILLING: [ShipmentStatus.READY_TO_SHIP, ShipmentStatus.CANCELLED],
    READY_TO_SHIP: [ShipmentStatus.PICKED_UP],
    PICKED_UP: [ShipmentStatus.IN_TRANSIT],
    IN_TRANSIT: [ShipmentStatus.DELIVERED, ShipmentStatus.OUT_OF_DELIVERY],
    OUT_OF_DELIVERY: [ShipmentStatus.DELIVERED],
    DELIVERED: [],
    FAILED: [],
    CANCELLED: [],
};

@Injectable()
export class ShipmentStatusService {
    constructor(private shipmentRepo: ShipmentRepository) {}

    async changeStatus(shipmentId: string, nextStatus: ShipmentStatus) {
        const shipment = await this.shipmentRepo.findById(shipmentId);

        if (!shipment) throw new NotFoundException('Shipment not found');

        const allowed = ShipmentStatusTransition[shipment.status];

        if (!allowed.includes(nextStatus)) {
            const errMessage = `Invalid status transition: ${shipment.status} to ${nextStatus}`;
            throw new BadRequestException(errMessage);
        }

        return this.shipmentRepo.updateStatus({
            id: shipmentId,
            status: nextStatus,
        });
    }
}
