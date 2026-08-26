export interface IListPaginated<T> {
    data: T[];
    meta: { limit?: number; offset?: number };
}
