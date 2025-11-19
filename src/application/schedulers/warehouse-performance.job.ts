import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

import { OnTimeFulfillmentCalculator } from '@domain/warehouse/services/on-time-fulfillment-calculator';
import { WarehouseEventRepository } from '@infrastructure/warehouse/warehouse-event.repository';

@Injectable()
export class WarehousePerformanceAggregator {
    constructor(
        private warehouseEventRepo: WarehouseEventRepository,
        private onTimeFulfillmentCalc: OnTimeFulfillmentCalculator,
    ) {}

    // Avoid putting cron job inside domain modules
    @Cron(CronExpression.EVERY_6_HOURS)
    async aggregateDailyPerformance() {
        const periodEnd = new Date();
        const periodStart = new Date(Date.now() - 24 * 60 * 60 * 1000);
        console.log('daily warehouse cron...', { periodEnd, periodStart });

        const warehouses = await this.warehouseEventRepo.groupByType({
            type: 'ORDER_FULFILLED',
            startDate: periodStart,
            endDate: periodEnd,
        });
        console.log('warehouse...', warehouses);
        const warehouseIds = warehouses.map((item) => item.warehouseId);

        for (const warehouseId of warehouseIds) {
            const events = await this.warehouseEventRepo.findAllByWarehouse({
                warehouseId,
                type: 'ORDER_FULFILLED',
                startDate: periodStart,
                endDate: periodEnd,
            });

            const onTimeRate = this.onTimeFulfillmentCalc.calculate(events);

            console.log({
                warehouseId,
                metric: 'ON_TIME_FULFILLMENT',
                value: onTimeRate,
            });
        }
    }
}
