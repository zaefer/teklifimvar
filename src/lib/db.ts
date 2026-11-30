import "server-only";
import fs from "node:fs";
import path from "node:path";
import { createClient, type Client, type InValue } from "@libsql/client";

/** Veritabanı dosyası ve yüklenen dosyalar bu klasörde tutulur. Sunucuda kalıcı diske bağlayın. */
export const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "data"));

/**
 * Şema değişiklikleri sırayla eklenir; daha önce uygulanmış adımlar tekrar çalışmaz.
 * Var olan bir adımı değiştirmeyin, yeni değişiklik için listeye yeni bir adım ekleyin.
 */
const MIGRATIONS: string[][] = [
  [
    `CREATE TABLE leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'yeni',
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT NOT NULL,
      email TEXT,
      city TEXT NOT NULL,
      district TEXT,
      timeline TEXT,
      budget TEXT,
      description TEXT,
      details TEXT NOT NULL DEFAULT '{}',
      source TEXT NOT NULL DEFAULT '{}',
      admin_note TEXT,
      consent_at TEXT NOT NULL,
      ip TEXT,
      user_agent TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE INDEX idx_leads_created ON leads(created_at)`,
    `CREATE INDEX idx_leads_status ON leads(status)`,
    `CREATE TABLE attachments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lead_id INTEGER NOT NULL,
      original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL,
      size INTEGER NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX idx_attachments_lead ON attachments(lead_id)`,
    `CREATE TABLE suppliers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      contact_name TEXT,
      phone TEXT,
      email TEXT,
      city TEXT,
      categories TEXT NOT NULL DEFAULT '',
      prices TEXT NOT NULL DEFAULT '{}',
      notes TEXT,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE lead_sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lead_id INTEGER NOT NULL,
      supplier_id INTEGER NOT NULL,
      price INTEGER NOT NULL DEFAULT 0,
      note TEXT,
      sent_at TEXT NOT NULL,
      paid INTEGER NOT NULL DEFAULT 0,
      paid_at TEXT,
      UNIQUE(lead_id, supplier_id)
    )`,
    `CREATE INDEX idx_sales_supplier ON lead_sales(supplier_id)`,
    `CREATE TABLE supplier_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      city TEXT,
      categories TEXT NOT NULL DEFAULT '',
      message TEXT,
      status TEXT NOT NULL DEFAULT 'yeni',
      consent_at TEXT NOT NULL,
      ip TEXT,
      created_at TEXT NOT NULL
    )`,
  ],
];

function createDbClient(): Client {
  const url = process.env.DATABASE_URL;
  if (url) {
    // Ör. Turso: libsql://... (DATABASE_AUTH_TOKEN ile)
    return createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN });
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  return createClient({ url: "file:" + path.join(DATA_DIR, "teklifimvar.db") });
}

async function migrate(db: Client) {
  if (!process.env.DATABASE_URL) {
    await db.execute("PRAGMA journal_mode = WAL");
    await db.execute("PRAGMA busy_timeout = 5000");
  }
  await db.execute("CREATE TABLE IF NOT EXISTS _migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)");
  const res = await db.execute("SELECT COALESCE(MAX(version), 0) AS v FROM _migrations");
  const current = Number(res.rows[0]?.v ?? 0);
  for (let v = current; v < MIGRATIONS.length; v++) {
    await db.batch(
      [
        ...MIGRATIONS[v],
        { sql: "INSERT INTO _migrations (version, applied_at) VALUES (?, ?)", args: [v + 1, new Date().toISOString()] },
      ],
      "write",
    );
  }
}

const globalForDb = globalThis as unknown as { __tvDb?: Promise<Client> };

export function getDb(): Promise<Client> {
  if (!globalForDb.__tvDb) {
    const client = createDbClient();
    globalForDb.__tvDb = migrate(client)
      .then(() => client)
      .catch((err) => {
        globalForDb.__tvDb = undefined;
        throw err;
      });
  }
  return globalForDb.__tvDb;
}

export type Row = Record<string, unknown>;

export async function all<T = Row>(sql: string, args: InValue[] = []): Promise<T[]> {
  const db = await getDb();
  const res = await db.execute({ sql, args });
  return res.rows.map((r) => ({ ...r }) as T);
}

export async function one<T = Row>(sql: string, args: InValue[] = []): Promise<T | null> {
  const rows = await all<T>(sql, args);
  return rows[0] ?? null;
}

export async function run(sql: string, args: InValue[] = []) {
  const db = await getDb();
  return db.execute({ sql, args });
}

export function nowIso() {
  return new Date().toISOString();
}
