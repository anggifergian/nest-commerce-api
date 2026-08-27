import z from 'zod';

export const productVariantNameSchema = z.string().trim().min(1, 'name required').max(255, 'name too long');
