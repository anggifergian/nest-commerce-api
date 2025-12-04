import { Decimal } from '@prisma/client/runtime/index-browser';
import { DecimalUtil } from '@shared/utils/decimal.util';

export class OrderCalculationService {
    calculate(data: Array<{ quantity: number; price: Decimal; id: string }>) {
        let grandtotal = DecimalUtil.toDecimal(0);

        const items = data.map((item) => {
            const basePrice = DecimalUtil.toDecimal(item.price);
            const orderQty = DecimalUtil.toDecimal(item.quantity);
            const subtotal = DecimalUtil.multiply(basePrice, orderQty);

            grandtotal = DecimalUtil.sum(grandtotal, subtotal);

            return { ...item, subtotal };
        });

        return { items, grandtotal };
    }
}
