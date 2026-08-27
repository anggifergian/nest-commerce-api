import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

// import { OnTimeFulfillmentCalculator } from '@domain/warehouse/services/on-time-fulfillment-calculator';
import { WarehouseEventRepository } from '@infrastructure/warehouse/warehouse-event.repository';
import { WarehouseEventType } from '@customTypes/common/order-event.type';

@Injectable()
export class WarehousePerformanceAggregator {
    constructor(
        private warehouseEventRepo: WarehouseEventRepository,
        // private onTimeFulfillmentCalc: OnTimeFulfillmentCalculator,
    ) {}

    // Avoid putting cron job inside domain modules
    // To calculate On-Time Fulfillment Rate, use ORDER_ASSIGNED and ORDER_SHIPPED events.
    // Do not use ORDER_FULFILLED.
    @Cron(CronExpression.EVERY_10_SECONDS)
    async aggregateWarehouseOntimeFulfillmentRateDaily() {
        const periodEnd = new Date();
        const periodStart = new Date(Date.now() - 24 * 60 * 60 * 1000);
        console.log('daily warehouse cron...', { periodEnd, periodStart });

        const result = await this.warehouseEventRepo.findAllGroupByOrder();
        console.log('shippedAt & assignedAt', result);

        const warehouses = await this.warehouseEventRepo.groupByType({
            type: WarehouseEventType.ORDER_FULFILLED,
            startDate: periodStart,
            endDate: periodEnd,
        });
        console.log('warehouse...', warehouses);
        const warehouseIds = warehouses.map((item) => item.warehouseId);

        for (const warehouseId of warehouseIds) {
            console.log(warehouseId);
            // const events = await this.warehouseEventRepo.findAllByWarehouse({
            //     warehouseId,
            //     type: WarehouseEventType.ORDER_FULFILLED,
            //     startDate: periodStart,
            //     endDate: periodEnd,
            // });
            // const onTimeRate = this.onTimeFulfillmentCalc.calculate(events);
            // console.log({
            //     warehouseId,
            //     metric: 'ON_TIME_FULFILLMENT',
            //     value: onTimeRate,
            // });
        }
    }
}
