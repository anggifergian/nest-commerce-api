export const MovementType = {
    IN: 'IN',
    OUT: 'OUT',
    ADJUSTMENT: 'ADJUSTMENT',
    RESERVE: 'RESERVE',
    RELEASE: 'RELEASE',
    RETURN: 'RETURN',
    // TRANSFER: 'TRANSFER',
} as const;

export const MovementReferenceType = {
    PURCHASE: 'PURCHASE',
    ORDER: 'ORDER',
    RETURN: 'RETURN',
    MANUAL_ADJUSTMENT: 'MANUAL_ADJUSTMENT',
} as const;

export type MovementType = (typeof MovementType)[keyof typeof MovementType];
export type MovementReferenceType =
    (typeof MovementReferenceType)[keyof typeof MovementReferenceType];
