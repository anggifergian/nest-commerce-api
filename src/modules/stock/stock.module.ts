import { Module } from '@nestjs/common';
import { StockService } from './stock.service';
import { StockController } from './stock.controller';
import { StockMovementService } from '../stock-movement/stock-movement.service';
import { StockReserveStrategy } from './strategies/stock-reserve.strategy';
import { StockReleaseStrategy } from './strategies/stock-release.strategy';
import { StockDeductStrategy } from './strategies/stock-deduct.strategy';
import { StockInStrategy } from './strategies/stock-in.strategy';
import { StockAdjustmentStrategy } from './strategies/stock-adjustment.strategy';
import { StockReturnStrategy } from './strategies/stock-return.strategy';

@Module({
    providers: [
        StockService,
        StockMovementService,
        StockReserveStrategy,
        StockReleaseStrategy,
        StockDeductStrategy,
        StockInStrategy,
        StockAdjustmentStrategy,
        StockReturnStrategy,
    ],
    controllers: [StockController],
})
export class StockModule {}
