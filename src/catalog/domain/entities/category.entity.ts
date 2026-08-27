export class CategoryEntity {
    constructor(
        public readonly id: string,
        public readonly name: string,
        public readonly slug: string,
        public readonly description: string | null,
        public readonly isActive: boolean,
        public readonly createdAt: Date,
        public readonly updatedAt: Date,
    ) {}

    restore(row: {
        id: string;
        name: string;
        slug: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }) {
        return new CategoryEntity(
            row.id,
            row.name,
            row.slug,
            row.description,
            row.isActive,
            row.createdAt,
            row.updatedAt,
        );
    }

    patch(data: { name?: string; slug?: string; description?: string | null; isActive?: boolean }): CategoryEntity {
        return new CategoryEntity(
            this.id,
            data.name ?? this.name,
            data.slug ?? this.slug,
            data.description !== undefined ? data.description : this.description,
            data.isActive ?? this.isActive,
            this.createdAt,
            new Date(),
        );
    }
}
