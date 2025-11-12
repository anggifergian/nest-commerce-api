import { Body, Controller, Get, Post } from '@nestjs/common';
import { WarehouseService } from './warehouse.service';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';

@Controller('warehouses')
export class WarehouseController {
    constructor(private warehouseService: WarehouseService) {}

    @Get()
    getAll() {
        return this.warehouseService.findAll();
    }

    @Post('/')
    createNew(@Body() body: CreateWarehouseDto) {
        return this.warehouseService.create(body);
    }
}
