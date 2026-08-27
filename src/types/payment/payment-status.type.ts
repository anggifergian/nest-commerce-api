export const PaymentStatus = {
    PENDING: 'PENDING',
    AWAITING_CONFIRMATION: 'AWAITING_CONFIRMATION',
    AUTHORIZED: 'AUTHORIZED',
    PAID: 'PAID',
    FAILED: 'FAILED',
    EXPIRED: 'EXPIRED',
    CANCELLED: 'CANCELLED',
    REFUNDED: 'REFUNDED',
    PARTIALLY_REFUNDED: 'PARTIALLY_REFUNDED',
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
