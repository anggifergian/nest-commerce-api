import { StockUpdateItemDto } from '@application/stock-bulk/dto/bulk-update-stock.dto';

export interface StockBulkUpdatePayload {
    userId: string;
    warehouseId: string;
    updates: StockUpdateItemDto[];
}

export interface StockBulkUpdateResponse {
    message: string;
    batchId: string;
    totalProcessed: number;
}
