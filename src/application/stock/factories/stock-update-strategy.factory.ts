import { BadRequestException, Injectable } from '@nestjs/common';
import { MovementType } from '@customTypes/stock/stock.type';

import { StockAdjustmentStrategy } from '@domain/stock/strategies/stock-adjustment.strategy';
import { StockInboundStrategy } from '@domain/stock/strategies/stock-inbound.strategy';
import { StockOutboundStrategy } from '@domain/stock/strategies/stock-outbound.strategy';
import { StockReserveStrategy } from '@domain/stock/strategies/stock-reserve.strategy';
import { StockReleaseStrategy } from '@domain/stock/strategies/stock-release.strategy';
import { StockReturnStrategy } from '@domain/stock/strategies/stock-return.strategy';
import { IStockUpdateStrategy } from '@domain/stock/interfaces/stock-update-strategy.type';

@Injectable()
export class StockUpdateStrategyFactory {
    constructor(
        private readonly stockReserveStrategy: StockReserveStrategy,
        private readonly stockReleaseStrategy: StockReleaseStrategy,
        private readonly stockOutbondStrategy: StockOutboundStrategy,
        private readonly stockInStrategy: StockInboundStrategy,
        private readonly stockAdjustStrategy: StockAdjustmentStrategy,
        private readonly stockReturnStrategy: StockReturnStrategy,
    ) {}

    getStrategy(type: MovementType) {
        const strategyMap: Record<MovementType, IStockUpdateStrategy> = {
            [MovementType.RESERVE]: this.stockReserveStrategy,
            [MovementType.RELEASE]: this.stockReleaseStrategy,
            [MovementType.IN]: this.stockInStrategy,
            [MovementType.OUT]: this.stockOutbondStrategy,
            [MovementType.ADJUSTMENT]: this.stockAdjustStrategy,
            [MovementType.RETURN]: this.stockReturnStrategy,
        };

        const strategy = strategyMap[type];
        if (!strategy) {
            throw new BadRequestException(
                'No stock update strategy implemented.',
            );
        }

        return strategy;
    }
}
