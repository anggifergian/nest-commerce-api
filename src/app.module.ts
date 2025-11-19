import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BullWorkerModule } from '@shared/modules/worker.module';
import { CommonModule } from '@shared/modules/common.module';
import { CronModule } from '@shared/modules/cron.module';

import { UserModule } from '@infrastructure/user/user.module';
import { AddressModule } from '@infrastructure/address/address.module';
import { WarehouseModule } from '@infrastructure/warehouse/warehouse.module';
import { ProductModule } from '@infrastructure/product/product.module';
import { StockModule } from '@infrastructure/stock/stock.module';
import { StockMovementModule } from '@infrastructure/stock-movement/stock-movement.module';
import { ProductVariantModule } from '@infrastructure/product-variant/product-variant.module';
import { AuthModule } from '@infrastructure/auth/auth.module';

@Module({
    imports: [
        CommonModule,
        UserModule,
        AuthModule,
        AddressModule,
        WarehouseModule,
        ProductModule,
        ProductVariantModule,
        StockModule,
        StockMovementModule,
        BullWorkerModule,
        CronModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
