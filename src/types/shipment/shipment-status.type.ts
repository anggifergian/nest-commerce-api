export const ShipmentStatus = {
    PENDING: 'PENDING',
    FULFILLING: 'FULFILLING',
    READY_TO_SHIP: 'READY_TO_SHIP',
    PICKED_UP: 'PICKED_UP',
    IN_TRANSIT: 'IN_TRANSIT',
    OUT_OF_DELIVERY: 'OUT_OF_DELIVERY',
    DELIVERED: 'DELIVERED',
    FAILED: 'FAILED',
    CANCELLED: 'CANCELLED',
} as const;

export type ShipmentStatus = (typeof ShipmentStatus)[keyof typeof ShipmentStatus];
