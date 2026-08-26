import { DatabaseClient } from './database-client.type';

export abstract class TransactionManager {
    abstract run<T>(fn: (db: DatabaseClient) => Promise<T>): Promise<T>;
}
