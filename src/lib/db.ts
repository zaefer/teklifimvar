import "server-only";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { envValue } from "@/config/env-value";

/**
 * Veritabanı dosyası ve yüklenen dosyalar bu klasörde tutulur.
 * Sunucuda (ör. Hostinger) uygulama klasörünün DIŞINDA kalıcı bir klasör verin;
 * aksi hâlde her yeniden yüklemede (deploy) veriler silinir.
 */
const DATA_DIR_ENV = envValue(process.env.DATA_DIR);
export const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ DATA_DIR_ENV || path.join(/*turbopackIgnore: true*/ process.cwd(), "data"));

/** Canlıda veri klasörü uygulama klasörünün içindeyse (veya ayarlanmamışsa) yeniden yüklemede veriler silinir. */
/** Uygulamanın (deploy edilen projenin) kök klasörü; sunucu .next/standalone içinden çalışsa da proje kökünü verir. */
function appRoot(): string {
  const cwd = /*turbopackIgnore: true*/ process.cwd();
  return cwd.replace(/[\\/]\.next[\\/]standalone[\\/]?$/, "");
}

function insideApp(p: string): boolean {
  const rel = path.relative(appRoot(), p);
  return rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel));
}

/** DATA_DIR için önerilen yol: sunucudaki ana dizinde, uygulama klasörünün dışında "teklifimvar-data". */
export function suggestedDataDir(): string {
  const cwd = appRoot();
  const inside = insideApp;
  const candidate = path.join(os.homedir(), "teklifimvar-data");
  // Ana dizin uygulama klasörünün kendisiyse, uygulama klasörünün yanına (kardeş klasör) öner.
  return inside(candidate) ? path.join(path.dirname(cwd), "teklifimvar-data") : candidate;
}

export function dataDirProblem(): string | null {
  if (process.env.NODE_ENV !== "production") return null;
  if (!DATA_DIR_ENV) return "DATA_DIR ayarlanmamış";
  if (!path.isAbsolute(DATA_DIR_ENV)) return `DATA_DIR tam yol değil ("${DATA_DIR_ENV}")`;
  if (insideApp(DATA_DIR)) return `DATA_DIR uygulama klasörünün içinde ("${DATA_DIR_ENV}")`;
  return null;
}

export type Arg = SQLInputValue;
type Statement = { sql: string; args?: Arg[] };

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
  // 2: elle girilen talepler, faturalama durumu, firma fatura bilgileri
  [
    `ALTER TABLE leads ADD COLUMN channel TEXT NOT NULL DEFAULT 'form'`,
    `ALTER TABLE leads ADD COLUMN consent_note TEXT`,
    `ALTER TABLE lead_sales ADD COLUMN status TEXT NOT NULL DEFAULT 'iletildi'`,
    `ALTER TABLE lead_sales ADD COLUMN invoice_no TEXT`,
    `ALTER TABLE lead_sales ADD COLUMN invoiced_at TEXT`,
    `UPDATE lead_sales SET status = 'odendi' WHERE paid = 1`,
    `ALTER TABLE lead_sales DROP COLUMN paid`,
    `CREATE INDEX idx_sales_sent ON lead_sales(sent_at)`,
    `ALTER TABLE suppliers ADD COLUMN legal_name TEXT`,
    `ALTER TABLE suppliers ADD COLUMN tax_office TEXT`,
    `ALTER TABLE suppliers ADD COLUMN tax_no TEXT`,
    `ALTER TABLE suppliers ADD COLUMN billing_address TEXT`,
    `ALTER TABLE suppliers ADD COLUMN agreement_date TEXT`,
    `ALTER TABLE suppliers ADD COLUMN payment_days INTEGER NOT NULL DEFAULT 15`,
  ],
  // 3: aylık üyelik ücreti
  [
    `ALTER TABLE suppliers ADD COLUMN monthly_fee INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE suppliers ADD COLUMN fee_waive_if_no_leads INTEGER NOT NULL DEFAULT 1`,
    `CREATE TABLE supplier_fees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      supplier_id INTEGER NOT NULL,
      month TEXT NOT NULL,
      amount INTEGER NOT NULL,
      status TEXT NOT NULL,
      invoice_no TEXT,
      invoiced_at TEXT,
      paid_at TEXT,
      UNIQUE(supplier_id, month)
    )`,
  ],
  // 4: talep ve başvurunun geldiği site dili
  [
    `ALTER TABLE leads ADD COLUMN lang TEXT NOT NULL DEFAULT 'tr'`,
    `ALTER TABLE supplier_applications ADD COLUMN lang TEXT NOT NULL DEFAULT 'tr'`,
  ],
  // 5: tedarikçi doğrulama: kimlik bilgileri, belgeler ve onay kayıtları (delil)
  [
    `ALTER TABLE supplier_applications ADD COLUMN legal_name TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN tax_office TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN tax_no TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN website TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN declaration_at TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN terms_accepted_at TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN terms_version TEXT`,
    `ALTER TABLE supplier_applications ADD COLUMN user_agent TEXT`,
    `CREATE TABLE application_files (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_id INTEGER NOT NULL,
      kind TEXT NOT NULL,
      original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL,
      size INTEGER NOT NULL,
      created_at TEXT NOT NULL
    )`,
    `CREATE INDEX idx_application_files_app ON application_files(application_id)`,
    `ALTER TABLE suppliers ADD COLUMN application_id INTEGER`,
  ],
  // 6: müşteri doğrulama: beyan kaydı, isteğe bağlı vergi no, telefonla doğrulama
  [
    `ALTER TABLE leads ADD COLUMN tax_no TEXT`,
    `ALTER TABLE leads ADD COLUMN declaration_at TEXT`,
    `ALTER TABLE leads ADD COLUMN terms_version TEXT`,
    `ALTER TABLE leads ADD COLUMN verified_at TEXT`,
    `ALTER TABLE leads ADD COLUMN verify_note TEXT`,
    `CREATE INDEX idx_leads_phone ON leads(phone)`,
    `CREATE INDEX idx_leads_ip ON leads(ip)`,
  ],
  // 7: yapay zekâ ön kontrolü ve otomatik iletim
  [
    `ALTER TABLE leads ADD COLUMN ai_status TEXT`,
    `ALTER TABLE leads ADD COLUMN ai_reasons TEXT`,
    `ALTER TABLE leads ADD COLUMN ai_checked_at TEXT`,
    `ALTER TABLE suppliers ADD COLUMN auto_forward INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE lead_sales ADD COLUMN auto INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE lead_sales ADD COLUMN email_sent_at TEXT`,
  ],
  // 8: büyük proje ücreti, müşteri bildirimi ve geri bildirimi
  [
    `ALTER TABLE suppliers ADD COLUMN prices_big TEXT NOT NULL DEFAULT '{}'`,
    `ALTER TABLE leads ADD COLUMN customer_notified_at TEXT`,
    `ALTER TABLE leads ADD COLUMN followup_sent_at TEXT`,
    `ALTER TABLE leads ADD COLUMN feedback TEXT`,
    `ALTER TABLE leads ADD COLUMN feedback_supplier_id INTEGER`,
    `ALTER TABLE leads ADD COLUMN feedback_note TEXT`,
    `ALTER TABLE leads ADD COLUMN feedback_at TEXT`,
  ],
];

function inTransaction<T>(db: DatabaseSync, fn: () => T): T {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

function open(): DatabaseSync {
  const problem = dataDirProblem();
  if (problem) {
    console.warn(`[teklifimvar] UYARI: ${problem}. Veriler yeniden yüklemede (deploy) silinebilir.`);
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(path.join(DATA_DIR, "teklifimvar.db"));
  db.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA synchronous = NORMAL;");
  db.exec("CREATE TABLE IF NOT EXISTS _migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)");
  const row = db.prepare("SELECT COALESCE(MAX(version), 0) AS v FROM _migrations").get() as { v: number } | undefined;
  for (let v = Number(row?.v ?? 0); v < MIGRATIONS.length; v++) {
    inTransaction(db, () => {
      for (const sql of MIGRATIONS[v]) db.exec(sql);
      db.prepare("INSERT INTO _migrations (version, applied_at) VALUES (?, ?)").run(v + 1, new Date().toISOString());
    });
  }
  return db;
}

const globalForDb = globalThis as unknown as { __tvDb?: DatabaseSync };

export function getDb(): DatabaseSync {
  if (!globalForDb.__tvDb) globalForDb.__tvDb = open();
  return globalForDb.__tvDb;
}

export type Row = Record<string, unknown>;

export async function all<T = Row>(sql: string, args: Arg[] = []): Promise<T[]> {
  return getDb().prepare(sql).all(...args) as T[];
}

export async function one<T = Row>(sql: string, args: Arg[] = []): Promise<T | null> {
  return (getDb().prepare(sql).get(...args) as T | undefined) ?? null;
}

export async function run(sql: string, args: Arg[] = []) {
  const res = getDb().prepare(sql).run(...args);
  return { changes: Number(res.changes), lastInsertRowid: Number(res.lastInsertRowid) };
}

/** Birden fazla yazma işlemini tek seferde (hepsi ya da hiçbiri) uygular. */
export async function batch(statements: Statement[]) {
  const db = getDb();
  inTransaction(db, () => {
    for (const s of statements) db.prepare(s.sql).run(...(s.args ?? []));
  });
}

export function nowIso() {
  return new Date().toISOString();
}

/** Veritabanının tutarlı bir kopyasını DATA_DIR içine yazar ve dosya yolunu döner (indirme sonrası silinmeli). */
export function backupDatabaseToFile(): string {
  const target = path.join(DATA_DIR, `yedek-${Date.now()}.db`);
  getDb().exec(`VACUUM INTO '${target.replace(/'/g, "''")}'`);
  return target;
}
