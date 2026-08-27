import { Body, Controller, Get, Param, ParseUUIDPipe, Post, Query, Request, UseGuards } from '@nestjs/common';
import { Request as ExpressReq } from 'express';

import { AuthJwtToken } from '@customTypes/auth/auth-token.type';
import { PassportJwtGuard } from '@infrastructure/auth/guards/passport-jwt.guard';
import { OrderResponseMapper } from '@presentation/mappers/order-response.mapper';

import { PlaceOrderDto } from '@application/order/dto/place-order.dto';
import { QueryOrderDto } from '@application/order/dto/query-order.dto';
import { GetDetailOrderUseCase } from '@application/order/use-cases/get-detail-order.use-case';
import { GetLazyOrderUseCase } from '@application/order/use-cases/get-lazy-order.use-case';
import { GetOrderItemByOrderUseCase } from '@application/order/use-cases/get-order-item-by-order.use-case';
import { PlaceOrderUseCase } from '@application/order/use-cases/place-order.use-case';

@UseGuards(PassportJwtGuard)
@Controller('orders')
export class OrderController {
    constructor(
        private getLazyOrderUseCase: GetLazyOrderUseCase,
        private getOrderItemByOrderUseCase: GetOrderItemByOrderUseCase,
        private getDetailOrderUseCase: GetDetailOrderUseCase,
        private placeOrderUseCase: PlaceOrderUseCase,
    ) {}

    @Get()
    async getAll(@Query() query: QueryOrderDto) {
        const data = await this.getLazyOrderUseCase.execute(query);
        return OrderResponseMapper.listLazy(data);
    }

    @Get(':id')
    async detail(@Param('id', new ParseUUIDPipe()) id: string) {
        const data = await this.getDetailOrderUseCase.execute({ id });
        return OrderResponseMapper.detail(data);
    }

    @Get(':id/order-items')
    getOrderItems(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.getOrderItemByOrderUseCase.execute({ orderNo: id });
    }

    @Post()
    createOrder(@Request() req: ExpressReq, @Body() body: PlaceOrderDto) {
        const token = req.user as AuthJwtToken;
        return this.placeOrderUseCase.execute({
            ...body,
            userId: token.user_id,
        });
    }
}
