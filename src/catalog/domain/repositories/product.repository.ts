import { DatabaseClient } from '@shared/db/database-client.type';
import { ProductEntity } from '@catalog/domain/entities/product.entity';
import { QueryProductDto } from '@catalog/application/queries/product/dto/query-product.dto';
import { ProductOption } from '@catalog/domain/entities/product-option.entity';
import { ProductOptionValue } from '@catalog/domain/entities/product-option-value.entity';
import { ProductVariant } from '../entities/product-variant.entity';

export abstract class ProductRepository {
    abstract withTransaction(db: DatabaseClient): ProductRepository;
    abstract create(data: ProductEntity): Promise<ProductEntity>;
    abstract createFull(data: ProductEntity): Promise<void>;
    abstract update(data: ProductEntity): Promise<ProductEntity>;
    abstract findById(id: string): Promise<ProductEntity | null>;
    abstract findAll(query: QueryProductDto): Promise<ProductEntity[]>;
    abstract delete(id: string): Promise<void>;
    abstract save(data: ProductEntity): Promise<void>;
    abstract saveOption(id: string, data: ProductOption): Promise<void>;
    abstract saveOptions(id: string, data: ProductOption[]): Promise<void>;

    abstract findOptionsByProductId(id: string): Promise<ProductOption[] | null>;

    abstract findOptionById(productId: string, optionId: string): Promise<ProductOption | null>;
    abstract updateOption(option: ProductOption): Promise<void>;

    abstract findOptionValueById(optionId: string, valueId: string): Promise<ProductOptionValue | null>;

    abstract updateOptionValue(value: ProductOptionValue): Promise<void>;

    abstract insertVariant(productId: string, variant: ProductVariant): Promise<ProductVariant | null>;
}
