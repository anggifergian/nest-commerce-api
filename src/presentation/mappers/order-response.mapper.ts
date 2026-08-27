import { IOrderDetail } from '@application/order/use-cases/get-detail-order.use-case';
import { IOrderListLazy } from '@application/order/use-cases/get-lazy-order.use-case';
import { MoneyPresenter } from '@presentation/presenters/money.presenter';

export class OrderResponseMapper {
    static detail(data: IOrderDetail) {
        return {
            id: data.id,
            orderNumber: data.orderNumber,
            status: data.status,
            subtotal: MoneyPresenter.present(data.subtotal),
            totalAmount: MoneyPresenter.present(data.totalAmount),
            items: OrderItemMapper.list(data.items),
            createdAt: data.createdAt.toISOString(),
            updatedAt: data.updatedAt.toISOString(),
        };
    }

    static listLazy(data: IOrderListLazy[]) {
        return data.map((item) => ({
            id: item.id,
            orderNumber: item.orderNumber,
            status: item.status,
            subtotal: MoneyPresenter.present(item.subtotal),
            totalAmount: MoneyPresenter.present(item.totalAmount),
            user: item.user,
            warehouse: item.warehouse,
            createdAt: item.createdAt.toISOString(),
            updatedAt: item.updatedAt.toISOString(),
        }));
    }
}

class OrderItemMapper {
    static detail(data: IOrderDetail['items'][number]) {
        return {
            id: data.id,
            quantity: data.quantity,
            basePrice: MoneyPresenter.present(data.basePrice),
            finalPrice: MoneyPresenter.present(data.finalPrice),
            subtotal: MoneyPresenter.present(data.subtotal),
            variant: data.variant,
        };
    }

    static list(data: IOrderDetail['items']) {
        return data.map((item) => this.detail(item));
    }
}
