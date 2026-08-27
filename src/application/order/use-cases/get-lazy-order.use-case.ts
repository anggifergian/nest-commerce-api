import { Injectable } from '@nestjs/common';
import { Decimal } from 'decimal.js/decimal';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { QueryOrderDto } from '../dto/query-order.dto';
import { OrderRepository } from '@infrastructure/order/order.repository';
import { OrderStatus } from '@customTypes/order/order-status.type';

export interface IOrderListLazy {
    user: {
        id: string;
        email: string;
    };
    warehouse: {
        id: string;
        code: string;
    } | null;
    id: string;
    orderNumber: string;
    subtotal: Decimal;
    totalAmount: Decimal;
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;
}

@Injectable()
export class GetLazyOrderUseCase implements IUseCase<QueryOrderDto & { warehouseId?: string }, IOrderListLazy[]> {
    constructor(private orderRepo: OrderRepository) {}

    async execute(input: QueryOrderDto & { warehouseId?: string }): Promise<IOrderListLazy[]> {
        const result = await this.orderRepo.findAll(input, input.warehouseId);
        return result;
    }
}
