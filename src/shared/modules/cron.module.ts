import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

import { WarehousePerformanceAggregator } from '@application/schedulers/warehouse-performance.job';
import { OnTimeFulfillmentCalculator } from '@domain/warehouse/services/on-time-fulfillment-calculator';
import { WarehouseEventRepository } from '@infrastructure/warehouse/warehouse-event.repository';

@Module({
    imports: [ScheduleModule.forRoot()],
    providers: [
        WarehousePerformanceAggregator,
        WarehouseEventRepository,
        OnTimeFulfillmentCalculator,
    ],
})
export class CronModule {}
