import { Module } from '@nestjs/common';

import { StockUpdateStrategyFactory } from '@application/stock/factories/stock-update-strategy.factory';
import { StockAdjustmentStrategy } from '@domain/stock/strategies/stock-adjustment.strategy';
import { StockInboundStrategy } from '@domain/stock/strategies/stock-inbound.strategy';
import { StockOutboundStrategy } from '@domain/stock/strategies/stock-outbound.strategy';
import { StockReleaseStrategy } from '@domain/stock/strategies/stock-release.strategy';
import { StockReserveStrategy } from '@domain/stock/strategies/stock-reserve.strategy';
import { StockReturnStrategy } from '@domain/stock/strategies/stock-return.strategy';

@Module({
    providers: [
        StockUpdateStrategyFactory,
        StockReserveStrategy,
        StockReleaseStrategy,
        StockOutboundStrategy,
        StockInboundStrategy,
        StockAdjustmentStrategy,
        StockReturnStrategy,
    ],
    exports: [StockUpdateStrategyFactory],
})
export class StockUpdateStrategyModule {}
