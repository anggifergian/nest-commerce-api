import { Decimal } from 'decimal.js/decimal';

export class DecimalUtil {
    static toDecimal(value: Decimal.Value, defaultValue = '0') {
        return new Decimal(value || defaultValue);
    }

    static sum(...values: Decimal[]) {
        return values.reduce(
            (acc, val) => acc.plus(this.toDecimal(val)),
            new Decimal(0),
        );
    }

    static subtract(a: Decimal.Value, b: Decimal.Value) {
        return this.toDecimal(a).minus(this.toDecimal(b));
    }

    static multiply(...values: Decimal[]) {
        return values.reduce(
            (acc: Decimal, val) => acc.mul(this.toDecimal(val)),
            new Decimal(1),
        );
    }

    static divide(a: Decimal.Value, b: Decimal.Value) {
        const divisor = this.toDecimal(b);
        if (divisor.isZero()) throw new Error('Division by zero!');
        return this.toDecimal(a).div(divisor);
    }

    static increment(value: Decimal.Value, step = 1) {
        return this.toDecimal(value).plus(this.toDecimal(step));
    }

    static decrement(value: Decimal.Value, step = 1) {
        return this.toDecimal(value).minus(this.toDecimal(step));
    }
}
