import { Injectable } from '@nestjs/common';

import { IUseCase } from '@customTypes/common/use-case.interface';
import { OrderItemRepository } from '@infrastructure/order-item/order-item.repository';
import { QueryOrderItemDto } from '../../order-item/dto/query-order-item.dto';

@Injectable()
export class GetOrderItemByOrderUseCase implements IUseCase<QueryOrderItemDto, any> {
    constructor(private orderItemRepo: OrderItemRepository) {}

    async execute(input: QueryOrderItemDto): Promise<any> {
        const data = await this.orderItemRepo.findAllByOrder(input.orderNo);
        return data;
    }
}
