import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { PaymentChannel } from '@customTypes/payment/payment-channel.type';
import { OrderItemDto, PlaceOrderDto } from '../dto/place-order.dto';
import { PrismaService } from '@shared/db/prisma.service';
import { OrderNumberUtil } from '@shared/utils/order-number.util';
import { DecimalUtil } from '@shared/utils/decimal.util';

import { ProductVariantRepository } from '@catalog/domain/repositories/product-variant.repository';
import { WarehouseRepository } from '@infrastructure/warehouse/warehouse.repository';
import { OrderRepository } from '@infrastructure/order/order.repository';
import { OrderItemRepository } from '@infrastructure/order-item/order-item.repository';

import { PaymentRepository } from '@infrastructure/payment/payment.repository';

export interface ProductVariantWithSubtotal {
    id: string;
    quantity: number;
    price: number;
    subtotal: number;
    snapshot: any;
}

@Injectable()
export class PlaceOrderUseCase implements IUseCase<PlaceOrderDto & { userId: string }, any> {
    constructor(
        private prisma: PrismaService,
        private orderRepo: OrderRepository,
        private orderItemRepo: OrderItemRepository,
        private productVariantRepo: ProductVariantRepository,
        private warehouseRepo: WarehouseRepository,
        private paymentRepo: PaymentRepository,
    ) {}

    async execute(input: PlaceOrderDto & { userId: string }): Promise<any> {
        const { items } = input;

        const validQuantity = items.every((item) => item.quantity > 0);
        if (!validQuantity) throw new BadRequestException('Invalid quantity');

        const orderItemMap = new Map<string, OrderItemDto>();
        items.every((item) => orderItemMap.set(item.sku, item));

        const rawOrderItems = await Promise.all(
            items.map(async (i) => {
                const variant = await this.productVariantRepo.findBySkuForOrder(i.sku);
                if (!variant) throw new NotFoundException('Product not found');

                const item = orderItemMap.get(variant.sku);
                const quantity = !item ? 0 : +item.quantity.toString();

                return { ...variant, quantity };
            }),
        );

        if (!rawOrderItems.length) throw new NotFoundException('Items not found');

        const validProducts = rawOrderItems.every((item) => item !== null);
        if (!validProducts) throw new BadRequestException('Invalid product');

        // const IDs = rawOrderItems.filter((p) => p !== null).map((p) => p.id);
        // const whCandidates = await this.warehouseRepo.findByProductVariantIds(IDs);

        // const metric = {
        //     availabilityWeight: 0.6,
        //     distanceWeight: 0.4,
        // };

        // const warehouse = this.warehouseSelection.select({
        //     warehouses: whCandidates,
        //     variants: rawOrderItems,
        //     metric,
        // });

        const result = await this.prisma.$transaction(async (tx) => {
            // for (const stock of warehouse.stocks) {
            //     const selected = rawOrderItems.find((item) => stock.productVariantId === item.id);
            //     if (!selected) continue;
            //     await this.stockReserve.execute(tx, stock, selected.quantity);
            // }

            const orderGrandtotal = DecimalUtil.toDecimal(0);
            for (const item of rawOrderItems) {
                const subtotal = item.price.mul(item.quantity);
                orderGrandtotal.plus(subtotal);
            }

            const orderNoUtil = new OrderNumberUtil();
            const orderNumber = orderNoUtil.generate();

            const order = await this.orderRepo.initOrder(
                {
                    orderNumber,
                    subtotal: orderGrandtotal,
                    totalAmount: orderGrandtotal,
                    userId: input.userId,
                },
                tx,
            );

            const orderId = order.id;

            await this.orderItemRepo.create(
                rawOrderItems.map((item) => ({
                    orderId,
                    productVariantId: item.id,
                    quantity: item.quantity,
                    basePrice: item.price,
                    finalPrice: item.price,
                    subtotal: item.price.mul(item.quantity),
                })),
                tx,
            );

            const lastAttempt = await this.paymentRepo.findLastAttempt({ orderId }, tx);

            const attemptNo = lastAttempt ? lastAttempt.attemptNo + 1 : 1;
            const externalId = `${orderNumber}-payment-${attemptNo}`;

            await this.paymentRepo.markPending(
                {
                    orderId,
                    attemptNo,
                    externalId,
                    channel: PaymentChannel.VIRTUAL_ACCOUNT,
                    type: 'PAYMENT',
                    gateway: 'XENDIT',
                    amount: orderGrandtotal.toString(),
                },
                tx,
            );

            return {
                orderId,
                externalId,
                grandtotal: orderGrandtotal,
                orderNumber,
            };
        });

        // Calling payment gateway outside transaction
        // Need to be wrap inside try-catch block
        // const gatewayResp = await paymentGateway.createPayment({
        //     external_id: result.externalId,
        //     amount: result.grandtotal,
        // });

        // Update payment by external id

        return {
            amount: result.grandtotal,
            orderNo: result.orderNumber,
            externalId: result.externalId,
        };
    }
}
