import Database from "better-sqlite3";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = path.resolve(__dirname, "../migrations");
const DB_PATH = process.env.DB_PATH ?? path.resolve(__dirname, "../profile.sqlite");

function listMigrations(): string[] {
  return readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith(".sql"))
    .sort();
}

function ensureMigrationsTable(db: Database.Database): void {
  db.exec(
    "CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)",
  );
}

function applied(db: Database.Database): Set<string> {
  const rows = db.prepare("SELECT name FROM _migrations").all() as { name: string }[];
  return new Set(rows.map((r) => r.name));
}

function main(): void {
  const db = new Database(DB_PATH);
  ensureMigrationsTable(db);
  const done = applied(db);

  for (const name of listMigrations()) {
    if (done.has(name)) {
      console.log(`= skip  ${name}`);
      continue;
    }
    const sql = readFileSync(path.join(MIGRATIONS_DIR, name), "utf8");
    const tx = db.transaction(() => {
      db.exec(sql);
      db.prepare("INSERT INTO _migrations (name, applied_at) VALUES (?, ?)").run(
        name,
        new Date().toISOString(),
      );
    });
    tx();
    console.log(`+ apply ${name}`);
  }
  db.close();
  console.log(`done. db: ${DB_PATH}`);
}

main();
