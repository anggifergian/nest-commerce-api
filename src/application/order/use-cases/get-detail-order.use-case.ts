import { Injectable, NotFoundException } from '@nestjs/common';
import { Decimal } from 'decimal.js/decimal';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { OrderRepository } from '@infrastructure/order/order.repository';

export interface IOrderDetail {
    id: string;
    orderNumber: string;
    subtotal: Decimal;
    totalAmount: Decimal;
    status: string;
    createdAt: Date;
    updatedAt: Date;
    items: {
        id: string;
        subtotal: Decimal;
        quantity: number;
        basePrice: Decimal;
        finalPrice: Decimal;
        variant: {
            id: string;
            productId: string;
            sku: string;
            name: string;
            uom: string;
        };
    }[];
}

@Injectable()
export class GetDetailOrderUseCase implements IUseCase<{ id: string }, IOrderDetail> {
    constructor(private orderRepo: OrderRepository) {}

    async execute(input: { id: string }): Promise<IOrderDetail> {
        const data = await this.orderRepo.findOrderDetail(input.id);

        if (!data) throw new NotFoundException();

        return data;
    }
}
