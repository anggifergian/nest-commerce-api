import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';

import { ResponseInterceptor } from '@shared/utils/response.interceptor';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BullWorkerModule } from '@shared/modules/worker.module';
import { CommonModule } from '@shared/modules/common.module';

import { UserModule } from '@infrastructure/user/user.module';
import { AddressModule } from '@infrastructure/address/address.module';
import { WarehouseModule } from '@infrastructure/warehouse/warehouse.module';
import { CatalogModule } from './catalog/catalog.module';

import { AuthModule } from '@infrastructure/auth/auth.module';
import { OrderModule } from '@infrastructure/order/order.module';
import { WebhookModule } from '@infrastructure/webhook/webhook.module';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
    imports: [
        CommonModule,
        UserModule,
        AuthModule,
        AddressModule,
        WarehouseModule,
        CatalogModule,

        BullWorkerModule,
        // CronModule,
        OrderModule,
        WebhookModule,

        EventEmitterModule.forRoot(),
    ],
    controllers: [AppController],
    providers: [AppService, { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor }],
})
export class AppModule {}
