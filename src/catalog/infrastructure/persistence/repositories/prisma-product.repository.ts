import { Prisma } from 'generated/prisma/client';

import { DatabaseClient } from '@shared/db/database-client.type';
import { ProductEntity } from '@catalog/domain/entities/product.entity';
import { ProductRepository } from '@catalog/domain/repositories/product.repository';

import { QueryProductDto } from '@catalog/application/queries/product/dto/query-product.dto';
import { ProductMapper } from '../mapper/product.mapper';
import { ProductOption } from '@catalog/domain/entities/product-option.entity';
import { ProductOptionMapper } from '../mapper/product-option.mapper';
import { ProductOptionValue } from '@catalog/domain/entities/product-option-value.entity';
import { ProductVariant } from '@catalog/domain/entities/product-variant.entity';
import { ProductVariantMapper } from '../mapper/product-variant.mapper';

export class PrismaProductRepository extends ProductRepository {
    constructor(private readonly db: DatabaseClient) {
        super();
    }

    withTransaction(db: DatabaseClient): ProductRepository {
        return new PrismaProductRepository(db);
    }

    async create(data: ProductEntity) {
        const { id: _id, ...product } = ProductMapper.toPersistence(data);
        const row = await this.db.product.create({
            data: product,
        });
        return ProductMapper.toDomain(row);
    }

    async update(data: ProductEntity) {
        const { id: _id, ...product } = ProductMapper.toPersistence(data);
        const row = await this.db.product.update({
            where: { id: data.id },
            data: product,
        });
        return ProductMapper.toDomain(row);
    }

    async findById(id: string): Promise<ProductEntity | null> {
        const row = await this.db.product.findUnique({ where: { id } });

        return row ? ProductMapper.toDomain(row) : null;
    }

    async findAll(query: QueryProductDto): Promise<ProductEntity[]> {
        const limit = Math.max(1, Math.floor(Number(query.limit) || 20));
        const offset = Math.max(0, Math.floor(Number(query.offset) || 0));

        const rows = await this.db.product.findMany({
            orderBy: { updatedAt: 'desc' },
            skip: offset,
            take: limit,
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
                ...(query.status && { status: query.status }),
            },
        });

        return rows.map((row) => ProductMapper.toDomain(row));
    }

    async delete(id: string): Promise<void> {
        await this.db.product.delete({ where: { id } });
    }

    async save(product: ProductEntity): Promise<void> {
        const run = async (tx: Prisma.TransactionClient) => {
            const { id, ...data } = ProductMapper.toPersistence(product);

            await tx.product.update({
                where: { id },
                data,
            });
        };

        if ('$transaction' in this.db) {
            await this.db.$transaction(run);
        } else {
            await run(this.db);
        }
    }

    async insertVariant(productId: string, data: ProductVariant) {
        const variantData = ProductVariantMapper.toPersistence(data);

        const product = await this.db.product.findFirst({
            where: { id: productId },
        });

        if (!product) return null;

        const row = await this.db.productVariant.create({ data: variantData });

        const variant = ProductVariantMapper.toDomain(row);

        return variant;
    }

    async createFull(product: ProductEntity): Promise<void> {
        const run = async (tx: Prisma.TransactionClient) => {
            await tx.product.create({
                data: ProductMapper.toPersistence(product),
            });

            const options = product.getOptions();
            if (options.length) {
                await tx.productOption.createMany({
                    data: options.map((opt) => ({
                        id: opt.id,
                        productId: product.id,
                        code: opt.getCode(),
                        name: opt.getName(),
                    })),
                });

                const allValues = options.flatMap((opt) =>
                    opt.getValues().map((v) => ({
                        id: v.id,
                        optionId: opt.id,
                        value: v.getValue(),
                    })),
                );
                if (allValues.length) {
                    await tx.productOptionValue.createMany({ data: allValues });
                }
            }

            const variants = product.getVariants();
            if (variants.length) {
                await tx.productVariant.createMany({
                    data: variants.map((v) => ProductVariantMapper.toPersistence(v)),
                });

                const allSelections = variants.flatMap((v) =>
                    v.getSelections().map((s) => ({
                        variantId: v.id,
                        optionId: s.optionId,
                        optionValueId: s.optionValueId,
                    })),
                );
                if (allSelections.length) {
                    await tx.productVariantSelection.createMany({ data: allSelections });
                }
            }
        };

        if ('$transaction' in this.db) {
            await this.db.$transaction(run);
        } else {
            await run(this.db);
        }
    }

    async saveOption(productId: string, data: ProductOption): Promise<void> {
        const option = ProductOptionMapper.toPersistence(data);
        await this.db.productOption.create({ data: { ...option, productId } });
    }

    async saveOptions(productId: string, options: ProductOption[]): Promise<void> {
        const run = async (tx: Prisma.TransactionClient) => {
            const optData = options.map((opt) => ({
                id: opt.id,
                productId,
                code: opt.getCode(),
                name: opt.getName(),
            }));
            await tx.productOption.createMany({ data: optData });

            const optValueData = options.flatMap((opt) =>
                opt.getValues().map((v) => ({
                    id: v.id,
                    optionId: opt.id,
                    value: v.getValue(),
                })),
            );
            await tx.productOptionValue.createMany({ data: optValueData });
        };

        if ('$transaction' in this.db) {
            await this.db.$transaction(run);
        } else {
            await run(this.db);
        }
    }

    async findOptionsByProductId(productId: string) {
        const product = await this.db.product.findUnique({
            where: { id: productId },
            select: { id: true },
        });

        if (!product) return null;

        const rows = await this.db.productOption.findMany({
            where: { productId },
            orderBy: { code: 'desc' },
            include: {
                values: {
                    orderBy: { value: 'desc' },
                },
            },
        });

        return rows.map((row) => {
            return ProductOption.restore({
                id: row.id,
                code: row.code,
                name: row.name,
                values: row.values.map((v) => {
                    return ProductOptionValue.restore({
                        id: v.id,
                        value: v.value,
                    });
                }),
            });
        });
    }

    async findOptionById(productId: string, optionId: string): Promise<ProductOption | null> {
        const row = await this.db.productOption.findFirst({
            where: { id: optionId, productId },
            include: { values: { orderBy: { value: 'desc' } } },
        });

        if (!row) return null;

        return ProductOption.restore({
            id: row.id,
            code: row.code,
            name: row.name,
            values: row.values.map((v) => ProductOptionValue.restore({ id: v.id, value: v.value })),
        });
    }

    async updateOption(option: ProductOption): Promise<void> {
        await this.db.productOption.update({
            where: { id: option.id },
            data: { name: option.getName() },
        });
    }

    async findOptionValueById(optionId: string, valueId: string): Promise<ProductOptionValue | null> {
        const row = await this.db.productOptionValue.findFirst({
            where: { id: valueId, optionId },
        });

        if (!row) return null;

        return ProductOptionValue.restore({ id: row.id, value: row.value });
    }

    async updateOptionValue(value: ProductOptionValue): Promise<void> {
        await this.db.productOptionValue.update({
            where: { id: value.id },
            data: { value: value.getValue() },
        });
    }
}
