# AGENTS.md — nest-commerce-api

This document describes the architecture, conventions, and patterns used in this codebase. Read it before generating or modifying code.

---

## Stack

| Concern | Library / Version |
|---|---|
| Framework | NestJS 11 |
| Language | TypeScript 5.7, ES2023 target |
| ORM | Prisma 6 (`generated/prisma/client`) |
| Database | PostgreSQL |
| Auth | Passport + JWT (`passport-jwt`) |
| Validation | `class-validator` + `class-transformer` + `zod` |
| Queue | BullMQ + Redis (`ioredis`) |
| Events | `@nestjs/event-emitter` |
| Money / Decimals | `decimal.js` |
| Testing | Jest 29 + `ts-jest` |

---

## Directory Structure

```
src/
├── catalog/                                # Catalog bounded context (self-contained)
│   ├── domain/
│   │   ├── entities/                       # Pure domain entities (no Prisma, no framework)
│   │   │   ├── product.entity.ts           # Aggregate Root
│   │   │   ├── product-variant.entity.ts   # Child Entity
│   │   │   ├── product-option.entity.ts    # Child Entity
│   │   │   ├── product-option-value.entity.ts # Child Entity
│   │   │   ├── product-variant-selection.entity.ts # Value Object
│   │   │   └── category.entity.ts          # Category Entity
│   │   └── repositories/                   # Abstract repository contracts
│   │       ├── product.repository.ts
│   │       ├── product-variant.repository.ts
│   │       ├── product-query.repository.ts # Read-model query contract
│   │       └── category.repository.ts
│   ├── application/
│   │   ├── commands/                       # Write operations (CQRS Commands)
│   │   │   ├── product/
│   │   │   │   ├── create-product.command.ts
│   │   │   │   ├── update-product.command.ts
│   │   │   │   ├── hard-delete-product.command.ts
│   │   │   │   ├── add-product-option.command.ts
│   │   │   │   ├── bulk-add-product-options.command.ts
│   │   │   │   ├── rename-product-option.command.ts
│   │   │   │   ├── rename-option-value.command.ts
│   │   │   │   ├── add-product-variant.command.ts
│   │   │   │   └── dto/
│   │   │   ├── variant/
│   │   │   │   ├── create-variant.command.ts
│   │   │   │   ├── update-variant.command.ts
│   │   │   │   └── dto/
│   │   │   └── category/
│   │   │       ├── create-category.command.ts
│   │   │       ├── update-category.command.ts
│   │   │       ├── delete-category.command.ts
│   │   │       └── dto/
│   │   └── queries/                        # Read operations (CQRS Queries)
│   │       ├── product/
│   │       │   ├── get-lazy-product.query.ts
│   │       │   ├── get-detail-product.query.ts
│   │       │   ├── get-product-options.query.ts
│   │       │   └── dto/
│   │       ├── variant/
│   │       │   ├── get-lazy-variant.query.ts
│   │       │   ├── get-detail-variant.query.ts
│   │       │   └── dto/
│   │       └── category/
│   │           ├── get-lazy-category.query.ts
│   │           ├── get-detail-category.query.ts
│   │           ├── get-category-by-slug.query.ts
│   │           └── dto/
│   ├── infrastructure/
│   │   ├── persistence/
│   │   │   ├── mapper/                     # Prisma row ↔ domain entity
│   │   │   │   ├── product.mapper.ts
│   │   │   │   ├── product-variant.mapper.ts
│   │   │   │   ├── product-option.mapper.ts
│   │   │   │   └── category.mapper.ts
│   │   │   └── repositories/               # Concrete Prisma write repositories
│   │   │       ├── prisma-product.repository.ts
│   │   │       ├── prisma-product-variant.repository.ts
│   │   │       └── prisma-category.repository.ts
│   │   └── query/                          # Concrete read-optimised query repositories
│   │       └── prisma-product-query.repository.ts
│   └── presentation/
│       └── public/                         # Public & admin handlers / controllers
│           ├── product.handler.ts
│           ├── product-variant.handler.ts
│           └── category.handler.ts
├── application/                            # Other bounded contexts (order, payment, shipment, etc.)
├── domain/                                 # Shared/other domain models (stock, warehouse, shipment)
├── infrastructure/                         # Non-catalog infrastructure (auth, address, etc.)
├── presentation/                           # Cross-module presentation mappers
├── shared/
│   ├── db/
│   │   ├── prisma.service.ts
│   │   ├── database-client.type.ts
│   │   ├── transaction-manager.ts
│   │   └── prisma-transaction-manager.ts
│   ├── modules/
│   │   ├── common.module.ts                # Global module — provides PrismaService, TransactionManager
│   │   └── cron.module.ts
│   └── utils/
│       ├── decimal.util.ts
│       └── response.interceptor.ts
└── types/                                  # Custom TypeScript types and domain enums
    ├── product/
    │   ├── product-status.type.ts
    │   └── product-variant.type.ts
    ├── common/
    └── order/
```

---

## Architecture: Layered DDD

The catalog module follows a strict layered architecture. Dependencies always point inward:

```
Presentation → Application → Domain ← Infrastructure
```

---

## Domain Layer (`src/catalog/domain/`)

Contains the core business models and invariants. Has **zero** framework or Prisma dependencies.

### 1. Aggregate Root Pattern (`ProductEntity`)

`ProductEntity` acts as the **Aggregate Root** managing its child collections (`ProductOption`, `ProductOptionValue`, `ProductVariant`, and `ProductVariantSelection`).

```typescript
export class ProductEntity {
    private _variants: ProductVariant[] = [];
    private _options = new Map<string, ProductOption>();

    constructor(
        public readonly id: string,
        private _name: string,
        private _description: string | null,
        private _categoryId: string | null,
        public readonly isActive: boolean,
        public readonly status: ProductStatus,
    ) {}

    // Factory method for new products
    static create(data: { name: string; description?: string; categoryId: string }): ProductEntity { ... }

    // Reconstitution method for persisting/rehydrating from DB
    static restore(data: {
        id: string;
        name: string;
        description?: string;
        categoryId: string | null;
        isActive: boolean;
        status: ProductStatus;
        options?: ProductOption[];
        variants?: ProductVariant[];
    }): ProductEntity { ... }

    // Domain mutation & invariant enforcement
    changeName(value: string): void { ... }
    changeDescription(value: string): void { ... }
    changeCategory(categoryId: string): void { ... }

    addOption(input: { name: string; values: string[] }): ProductOption { ... }
    configureOptions(optionsDto: { name: string; values: string[] }[]): ProductOption[] { ... }

    addVariant(data: {
        sku: string;
        name: string;
        uom: string;
        price: Decimal;
        weight: number;
        selectedOptions?: { optionCode: string; value: string }[];
    }): ProductVariant { ... }

    configureVariants(data: { ... }[]): ProductVariant[] { ... }
}
```

### 2. Entity Creation Conventions

| Method | When to use | Behavior |
|---|---|---|
| `static create(...)` | Creating new domain entities | Generates `randomUUID()`, validates invariants, sets initial business defaults (e.g. `isActive: false`, `status: ProductStatus.DRAFT`). |
| `static restore(...)` | Hydrating entities from persistence | Reconstitutes existing state without re-generating IDs or overriding existing timestamps/statuses. |
| `patch(...)` | Lightweight immutable updates (e.g., `CategoryEntity`) | Returns a new entity instance with updated fields and fresh `updatedAt`. |

### 3. Variant Matrix & Invariant Validation

- **Combination Key Hashing**: Variant option combinations are identified by a deterministic hash of sorted option IDs:
  ```typescript
  // ProductVariant.createCombinationKey
  selections.map((s) => `${s.optionId}:${s.optionValueId}`).sort().join('|')
  ```
- **Two-Pass Atomic Validation**: When configuring multiple options (`configureOptions`) or variants (`configureVariants`), the aggregate performs all SKU uniqueness, option code uniqueness, and combination validity checks **before** applying any mutations to internal state.
- **Selection Completeness**: Every variant created must specify exactly one option value for every option registered on the product via `resolveSelections()`.

### 4. Domain Rules
- **Zero Prisma imports**: Domain entity files must never import Prisma types or `@prisma/client`.
- **Enums**: Always import custom domain enums from `@customTypes/product/product-status.type` (e.g., `ProductStatus`, `ProductVariantStatus`), never from `generated/prisma`.
- **Money / Currency**: Always use `Decimal` from `decimal.js/decimal` for price fields.
- **Invariants inside entities**: Field constraints (string lengths, non-empty checks, SKU format) belong in private/static domain validation methods (`validateName`, `validateSku`, `validateCode`).

---

## Repositories (`src/catalog/domain/repositories/`)

### Abstract Repositories (DI Tokens)

Abstract classes (not interfaces) are used for dependency injection tokens in NestJS.

```typescript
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
```

- `withTransaction(db: DatabaseClient)`: Required on all state-mutating repositories to participate in atomic `TransactionManager` runs.
- **CQRS Read Model**: Queries use `ProductQueryRepository` for read-optimized projections (`ProductListItem`, `ProductDetail`) bypassing write domain entities.

---

## Application Layer (`src/catalog/application/`)

Contains use-cases orchestrating domain models. Has **zero** Prisma or SQL imports.

### CQRS Pattern

| Type | Directory | Responsibility | Pattern |
|---|---|---|---|
| **Commands** | `application/commands/` | State mutations (create, update, delete) | Implement `IUseCase<Input, Output>` |
| **Queries** | `application/queries/` | Read projections | Implement `IUseCase<Input, Output>` |

### Use-Case Interface

```typescript
export interface IUseCase<Input, Output> {
    execute(input: Input): Promise<Output>;
}
```

### Transaction Management in Commands

When a use-case requires cross-table atomicity, inject `TransactionManager` and scope the repository:

```typescript
@Injectable()
export class UpdateCategoryCommand implements IUseCase<UpdateCategoryDto & { id: string }, any> {
    constructor(
        private tm: TransactionManager,
        private categoryRepo: CategoryRepository,
    ) {}

    execute(input: UpdateCategoryDto & { id: string }): Promise<any> {
        return this.tm.run(async (db) => {
            const repo = this.categoryRepo.withTransaction(db);
            const existing = await repo.findById(input.id);
            if (!existing) throw new NotFoundException('Category not found');

            const updated = existing.patch(input);
            return repo.update(updated);
        });
    }
}
```

### Command Validation & Exceptions
- Business rule conflicts (e.g. duplicate slug, SKU conflict) and not-found checks are evaluated at the command boundary and converted to NestJS HTTP exceptions (`NotFoundException`, `BadRequestException`, `ConflictException`).

---

## Infrastructure Layer (`src/catalog/infrastructure/`)

Provides concrete Prisma persistence. This is the **only** layer allowed to import from `generated/prisma/client`.

### Mappers (`infrastructure/persistence/mapper/`)

Each domain entity has a dedicated mapper with static methods:

| Method | Direction | Input | Output |
|---|---|---|---|
| `toDomain(row)` | Prisma → Domain | Prisma row / structural row type | Domain entity |
| `toPersistence(entity)` | Domain → Prisma | Domain entity | Plain Prisma data object |

```typescript
export class ProductMapper {
    static toDomain(row: PrismaProduct): ProductEntity {
        return new ProductEntity(
            row.id,
            row.name,
            row.description,
            row.categoryId,
            row.isActive,
            row.status as ProductStatus,
        );
    }

    static toPersistence(entity: ProductEntity) {
        return {
            id: entity.id,
            name: entity.name,
            description: entity.description,
            categoryId: entity.categoryId,
            isActive: entity.isActive,
            status: entity.status,
        };
    }
}
```

### Repositories DI Registration

Repositories receive `DatabaseClient` in their constructor and are registered in `CatalogModule` using `useFactory`:

```typescript
{
    provide: ProductRepository,
    useFactory: (prisma: PrismaService) => new PrismaProductRepository(prisma),
    inject: [PrismaService],
}
```

---

## Presentation Layer (`src/catalog/presentation/`)

NestJS controllers in `src/catalog/presentation/public/` handle HTTP requests and delegate immediately to commands and queries.

### Route Overview

| Method | Route | Handler | Purpose |
|---|---|---|---|
| `GET` | `/products` | `ProductHandler.findAll` | List products (paginated) |
| `GET` | `/products/:id` | `ProductHandler.findOne` | Get product details |
| `POST` | `/products` | `ProductHandler.create` | Create product with options & variants |
| `PATCH` | `/products/:id` | `ProductHandler.update` | Update product details |
| `GET` | `/products/:productId/options` | `ProductHandler.getOptions` | Get product options |
| `POST` | `/products/:productId/options` | `ProductHandler.bulkAddOptions` | Add options to product |
| `PATCH` | `/products/:productId/options/:optionId` | `ProductHandler.renameOption` | Rename product option |
| `PATCH` | `/products/:productId/options/:optionId/values/:valueId` | `ProductHandler.renameOptionValue` | Rename option value |
| `POST` | `/products/:productId/variants` | `ProductHandler.addVariant` | Add variant to product |
| `GET` | `/variants` | `ProductVariantHandler.findAll` | List variants |
| `GET` | `/variants/:id` | `ProductVariantHandler.detail` | Variant detail |
| `GET` | `/categories` | `CategoryHandler.findAll` | List categories |
| `GET` | `/categories/:id` | `CategoryHandler.findOne` | Category detail |

---

## Authentication & Guards

All routes require authentication via `PassportJwtGuard`:

```typescript
@UseGuards(PassportJwtGuard)
@Controller('products')
export class ProductHandler { ... }
```

- Missing or invalid token → `401 Unauthorized` (`"Invalid or missing token"`)
- Expired token → `401 Unauthorized` (`"Token has expired, please login again"`)

---

## Response Format

All controller responses are formatted by `ResponseInterceptor`:

```json
// Single Mutation or Query Result
{
    "message": "success",
    "data": { ... }
}

// Paginated Result
{
    "message": "success",
    "data": [ ... ],
    "meta": {
        "offset": 0,
        "limit": 20
    }
}
```

---

## Path Aliases (`tsconfig.json`)

Always use configured aliases instead of relative paths that cross directory boundaries:

| Alias | Target |
|---|---|
| `@catalog/*` | `src/catalog/*` |
| `@shared/*` | `src/shared/*` |
| `@customTypes/*` | `src/types/*` |
| `@infrastructure/*` | `src/infrastructure/*` |
| `@application/*` | `src/application/*` |
| `@domain/*` | `src/domain/*` |
| `@presentation/*` | `src/presentation/*` |

---

## Checklist for Adding Features

1. **Domain Model**: Update or create entity in `src/catalog/domain/entities/`. Define invariants and mutation methods (`create`, `restore`, `change*`).
2. **Repository Contract**: Define methods in `src/catalog/domain/repositories/`.
3. **Mapper**: Update `toDomain` and `toPersistence` in `src/catalog/infrastructure/persistence/mapper/`.
4. **Concrete Repository**: Implement database logic in `src/catalog/infrastructure/persistence/repositories/`.
5. **Application Use-Case**: Create Command or Query in `src/catalog/application/` implementing `IUseCase`.
6. **Module Registration**: Provide Command/Query in `CatalogModule`.
7. **Controller Route**: Expose route in `src/catalog/presentation/public/` with `ParseUUIDPipe` and DTO validation.
8. **Unit Tests**: Write `*.spec.ts` for commands covering all business rules and branch conditions.
