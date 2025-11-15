import { StockUpdateItemDto } from '@application/bulk/dto/bulk-update-stock.dto';

export interface StockBulkUpdatePayload {
    userId: string;
    warehouseId: string;
    updates: StockUpdateItemDto[];
}
