import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';

import { WarehousePerformanceAggregator } from '@application/schedulers/warehouse-performance.job';
import { WarehouseEventRepository } from '@infrastructure/warehouse/warehouse-event.repository';

@Module({
    imports: [ScheduleModule.forRoot()],
    providers: [WarehousePerformanceAggregator, WarehouseEventRepository],
})
export class CronModule {}
