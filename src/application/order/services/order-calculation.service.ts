import { Prisma } from 'generated/prisma/client';
import { Decimal } from 'decimal.js/decimal';

export class OrderCalculationService {
    calculate(data: Array<{ quantity: number; price: Prisma.Decimal; id: string }>) {
        const grandtotal = new Decimal(0);

        const items = data.map((item) => {
            const subtotal = item.price.mul(item.quantity);

            grandtotal.plus(subtotal);

            return { ...item, subtotal };
        });

        return { items, grandtotal };
    }
}
