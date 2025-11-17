// export const MovementType = {
//     IN: 'IN',
//     OUT: 'OUT',
//     ADJUSTMENT: 'ADJUSTMENT',
//     RESERVE: 'RESERVE',
//     RELEASE: 'RELEASE',
//     RETURN: 'RETURN',
//     // TRANSFER: 'TRANSFER',
// } as const;

export enum MovementType {
    IN = 'IN',
    OUT = 'OUT',
    RESERVE = 'RESERVE',
    RELEASE = 'RELEASE',
    ADJUSTMENT = 'ADJUSTMENT',
    RETURN = 'RETURN',
    // TRANSFER: 'TRANSFER',
}

export const MovementReferenceType = {
    PURCHASE: 'PURCHASE',
    ORDER: 'ORDER',
    RETURN: 'RETURN',
    MANUAL_ADJUSTMENT: 'MANUAL_ADJUSTMENT',
} as const;

// export type MovementType = (typeof MovementType)[keyof typeof MovementType];
export type MovementReferenceType =
    (typeof MovementReferenceType)[keyof typeof MovementReferenceType];
