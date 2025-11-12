import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommonModule } from '@shared/modules/common.module';
import { OrderModule } from '@modules/order/order.module';
import { UserModule } from '@modules/user/user.module';
import { AddressModule } from '@modules/address/address.module';
import { WarehouseModule } from '@modules/warehouse/warehouse.module';
import { ProductModule } from '@modules/product/product.module';
import { StockModule } from '@modules/stock/stock.module';
import { StockMovementModule } from '@modules/stock-movement/stock-movement.module';

@Module({
    imports: [
        CommonModule,
        OrderModule,
        UserModule,
        AddressModule,
        WarehouseModule,
        ProductModule,
        StockModule,
        StockMovementModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
