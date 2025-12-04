import { Injectable } from '@nestjs/common';
import { DecimalUtil } from '@shared/utils/decimal.util';

@Injectable()
export class WarehouseSelectionService {
    select(data: {
        warehouses: IWarehouse[];
        variants: IProductVariant[];
        metric: IWarehouseMetrics;
    }) {
        const { warehouses, variants, metric } = data;

        const warehousesWithScore = warehouses.map((wh) => {
            const availabilityScore = this.computeWarehouseAvailabilityScore(
                wh.stocks,
                variants,
                metric.availabilityWeight,
            );

            return {
                ...wh,
                score: availabilityScore,
            };
        });

        warehousesWithScore.sort((a, b) => b.score.cmp(a.score));

        return warehousesWithScore[0];
    }

    private computeWarehouseAvailabilityScore(
        stocks: IStock[],
        variants: IProductVariant[],
        availabilityWeight: number,
    ) {
        let stockRate = DecimalUtil.toDecimal(0);
        let count = DecimalUtil.toDecimal(0);

        for (const v of variants) {
            const stock = stocks.find((s) => s.productVariantId === v.id);
            if (!stock) continue;

            const currRate = DecimalUtil.divide(
                stock.availableQuantity,
                v.quantity,
            );
            stockRate = DecimalUtil.sum(stockRate, currRate);
            count = DecimalUtil.increment(count);
        }

        // Prevents dividing by zero if no product variants
        const averageStockRate = count.eq(0)
            ? DecimalUtil.toDecimal(0)
            : DecimalUtil.divide(stockRate, count);

        const availabilityScore = DecimalUtil.multiply(
            averageStockRate,
            DecimalUtil.toDecimal(availabilityWeight),
        );

        return availabilityScore;
    }
}

interface IWarehouse {
    id: string;
    stocks: IStock[];
}

interface IStock {
    id: string;
    productVariantId: string;
    availableQuantity: number;
    reservedQuantity: number;
}

interface IProductVariant {
    id: string;
    quantity: number;
}

interface IWarehouseMetrics {
    availabilityWeight: number;
    distanceWeight: number;
}
