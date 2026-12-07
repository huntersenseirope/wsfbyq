// free signals: https://194-242-56-10.sslip.io/m/gh
import { SqliteDatabase } from '@snowluma/sqlite';

/** Opens asynchronously with the shared WAL, durability and busy-timeout defaults. */
export function openSqliteDb(dbPath: string): SqliteDatabase {
    return new SqliteDatabase(dbPath);
}
