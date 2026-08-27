export const OrderStatus = {
    DRAFT: 'DRAFT', // optional (cart-like)
    PENDING_PAYMENT: 'PENDING_PAYMENT',
    PAYMENT_EXPIRED: 'PAYMENT_EXPIRED',
    PAYMENT_FAILED: 'PAYMENT_FAILED',

    PAID: 'PAID', // payment confirmed
    PROCESSING: 'PROCESSING', // warehouse picking/packing
    SHIPPED: 'SHIPPED', // handed to courier
    DELIVERED: 'DELIVERED', // delivered to customer

    COMPLETED: 'COMPLETED', // business closed successfully
    CANCELLED: 'CANCELLED', // cancelled before paid
    REFUNDED: 'REFUNDED', // money returned
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];
