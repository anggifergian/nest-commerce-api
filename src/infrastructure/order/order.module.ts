import { Module } from '@nestjs/common';

import { OrderItemRepository } from '@infrastructure/order-item/order-item.repository';
import { PaymentRepository } from '@infrastructure/payment/payment.repository';
import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';
import { PrismaProductVariantRepository } from '@catalog/infrastructure/persistence/repositories/prisma-product-variant.repository';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';
import { OrderController } from './order.controller';
import { OrderRepository } from './order.repository';

import { OrderCalculationService } from '@application/order/services/order-calculation.service';
import { GetDetailOrderUseCase } from '@application/order/use-cases/get-detail-order.use-case';
import { GetLazyOrderUseCase } from '@application/order/use-cases/get-lazy-order.use-case';
import { GetOrderItemByOrderUseCase } from '@application/order/use-cases/get-order-item-by-order.use-case';
import { PlaceOrderUseCase } from '@application/order/use-cases/place-order.use-case';

@Module({
    providers: [
        OrderRepository,
        OrderItemRepository,
        {
            provide: ProductVariantRepository,
            useClass: PrismaProductVariantRepository,
        },
        PaymentRepository,
        WarehouseRepository,

        OrderCalculationService,

        PlaceOrderUseCase,
        GetLazyOrderUseCase,
        GetOrderItemByOrderUseCase,
        GetDetailOrderUseCase,
    ],
    controllers: [OrderController],
})
export class OrderModule {}
