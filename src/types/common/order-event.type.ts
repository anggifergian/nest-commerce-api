export enum WarehouseEventType {
    ORDER_ASSIGNED = 'ORDER_ASSIGNED', // when the warehouse receives the order and SLA clock starts
    ORDER_SHIPPED = 'ORDER_SHIPPED', // when the warehouse hands the package to the shipping carrier
    ORDER_FULFILLED = 'ORDER_FULFILLED', // when customer has received the item, means the order has completed the entire fulfillment cycle
    ORDER_DELAYED = 'ORDER_DELAYED',
    ORDER_CANCELLED = 'ORDER_CANCELLED',
}

export const WAREHOUSE_EVENT_OCCURRED = 'warehouse.event.occurred';
