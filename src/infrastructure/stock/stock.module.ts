import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';

import { StockUpdateStrategyModule } from './stock-update-strategy.module';
import { PassportJwtStrategy } from '@infrastructure/auth/strategies/passport-jwt.strategy';
import { BulkUpdateStockUseCase } from '@application/bulk/use-cases/bulk-update-stock.use-case';
import { StockMovementDtoFactory } from '@application/stock-movement/factories/stock-movement.factory';
import { CreateStockUseCase } from '@application/stock/use-cases/create-stock.use-case';
import { GetLazyStockUseCase } from '@application/stock/use-cases/get-lazy-stock.use-case';
import { UpdateStockUseCase } from '@application/stock/use-cases/update-stock.use-case';
import { BulkQueue } from '@customTypes/common/bulk-queue.type';

import { ProductVariantRepository } from '@infrastructure/product-variant/product-variant.repository';
import { BulkStockConsumer } from '@infrastructure/bulk-stock/bulk-stock.consumer';
import { BulkStockQueue } from '@infrastructure/bulk-stock/bulk-stock.queue';
import { StockMovementRepository } from '@infrastructure/stock-movement/stock-movement.repository';
import { StockController } from '@infrastructure/stock/stock.controller';
import { StockRepository } from '@infrastructure/stock/stock.repository';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';

@Module({
    imports: [
        BullModule.registerQueue({ name: BulkQueue.stockBulk }),
        StockUpdateStrategyModule,
    ],
    providers: [
        PassportJwtStrategy,
        BulkStockQueue,
        BulkStockConsumer,

        StockMovementDtoFactory,

        StockRepository,
        StockMovementRepository,
        WarehouseRepository,
        ProductVariantRepository,

        BulkUpdateStockUseCase,
        CreateStockUseCase,
        UpdateStockUseCase,
        GetLazyStockUseCase,
    ],
    controllers: [StockController],
})
export class StockModule {}
