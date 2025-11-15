import { Injectable } from '@nestjs/common';

import { CreateStockMovementDto } from '@application/stock-movement/dto/create-stock-movement.dto';
import { MovementReferenceType } from '@customTypes/stock/stock.type';

// Do not pass DTOs into factories
@Injectable()
export class StockMovementDtoFactory {
    createPayload(params: {
        productVariantId: string;
        warehouseId: string;
        quantity: number;
        referenceId?: string;
        referenceType?: MovementReferenceType;
        notes?: string;
        performedBy?: string;
    }): CreateStockMovementDto {
        const dto = new CreateStockMovementDto();
        dto.productVariantId = params.productVariantId;
        dto.warehouseId = params.warehouseId;
        dto.quantity = params.quantity;
        dto.referenceId = params.referenceId;
        dto.referenceType = params.referenceType;
        dto.notes = params.notes;
        dto.performedBy = params.performedBy;

        return dto;
    }
}
