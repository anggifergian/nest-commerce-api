import { Decimal } from 'decimal.js/decimal';

export class MoneyPresenter {
    static present(value: Decimal | string | number, currency = 'IDR', locale = 'id-ID') {
        const decimal = new Decimal(value);

        let formatted = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency,
            minimumFractionDigits: 0,
        }).format(decimal.toNumber());

        if (currency === 'IDR') {
            formatted = formatted
                .replace(/\u00A0/g, '') // remove NBSP
                .replace(/^Rp\.?/, 'Rp') // remove dot after Rp
                .replace(/^Rp\s?/, 'Rp'); // remove space after Rp
        }

        return {
            amount: decimal.toNumber(),
            currency,
            formattedValue: formatted,
        };
    }
}
