import { DatabaseClient } from '@shared/db/database-client.type';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';
import {
    ProductVariantRepository,
    ProductVariantForOrder,
    ProductVariantSkuForOrder,
} from '@catalog/domain/repositories/product-variant.repository';
import { CreateVariantDto } from '@catalog/application/commands/variant/dto/create-variant.dto';
import { UpdateVariantDto } from '@catalog/application/commands/variant/dto/update-variant.dto';
import { QueryVariantDto } from '@catalog/application/queries/variant/dto/query-variant.dto';
import { ProductVariantMapper } from '../mapper/product-variant.mapper';

export class PrismaProductVariantRepository extends ProductVariantRepository {
    constructor(private readonly db: DatabaseClient) {
        super();
    }

    withTransaction(db: DatabaseClient): ProductVariantRepository {
        return new PrismaProductVariantRepository(db);
    }

    async create(data: CreateVariantDto): Promise<ProductVariant> {
        const row = await this.db.productVariant.create({ data });
        return ProductVariantMapper.toDomain(row);
    }

    async update(id: string, data: UpdateVariantDto): Promise<ProductVariant> {
        const row = await this.db.productVariant.update({
            where: { id },
            data,
        });
        return ProductVariantMapper.toDomain(row);
    }

    async findById(id: string): Promise<ProductVariant | null> {
        const row = await this.db.productVariant.findUnique({
            where: { id },
            select: {
                id: true,
                productId: true,
                sku: true,
                name: true,
                uom: true,
                price: true,
                weight: true,
                totalSold: true,
                status: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        return row ? ProductVariantMapper.toDomain(row) : null;
    }

    findByIdForOrder(id: string): Promise<ProductVariantForOrder | null> {
        return this.db.productVariant.findUnique({
            where: { id },
            select: {
                id: true,
                productId: true,
                sku: true,
                name: true,
                price: true,
                weight: true,
            },
        });
    }

    async findBySku(sku: string): Promise<ProductVariant | null> {
        const row = await this.db.productVariant.findUnique({ where: { sku } });
        return row ? ProductVariantMapper.toDomain(row) : null;
    }

    findBySkuForOrder(sku: string): Promise<ProductVariantSkuForOrder | null> {
        return this.db.productVariant.findUnique({
            where: { sku },
            select: { id: true, sku: true, weight: true, price: true },
        });
    }

    async findAll(query: QueryVariantDto): Promise<ProductVariant[]> {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        const rows = await this.db.productVariant.findMany({
            where: {
                ...(query.search && {
                    OR: [
                        {
                            name: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }),
                ...(query.sku && {
                    sku: { contains: query.sku, mode: 'insensitive' },
                }),
                ...(query.status && { status: query.status }),
                ...(query.minPrice || query.maxPrice
                    ? {
                          price: {
                              ...(query.minPrice && { gte: query.minPrice }),
                              ...(query.maxPrice && { lte: query.maxPrice }),
                          },
                      }
                    : {}),
            },
            select: {
                id: true,
                productId: true,
                sku: true,
                name: true,
                uom: true,
                price: true,
                weight: true,
                totalSold: true,
                status: true,
                isActive: true,
                createdAt: true,
                updatedAt: true,
            },
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
        });

        return rows.map((row) => ProductVariantMapper.toDomain(row));
    }
}
