import Database from "better-sqlite3";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function openDb(dbPath?: string): Database.Database {
  const resolved =
    dbPath ?? path.resolve(__dirname, "../../../db/profile.sqlite");
  return new Database(resolved);
}
