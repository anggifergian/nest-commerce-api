export const PaymentChannel = {
    VIRTUAL_ACCOUNT: 'VIRTUAL_ACCOUNT',
    QRIS: 'QRIS',
    CARD: 'CARD',
} as const;

export type PaymentChannel = (typeof PaymentChannel)[keyof typeof PaymentChannel];
