import "server-only";
import { all, one, run, nowIso, batch, type Arg } from "./db";
import { CATEGORIES, CHANNELS, DETAIL_FIELDS, ZAMAN_SECENEKLERI, TESLIM_SECENEKLERI, BUTCE_SECENEKLERI, formatDetailValue, optionLabel, requestTitle, type CategoryKey, type Channel, type LeadStatus, type SaleStatus } from "./catalog";
import { formatPhone, leadCode, formatDate } from "./format";
import { site } from "@/config/site";

export type Lead = {
  id: number;
  code: string;
  category: CategoryKey;
  status: LeadStatus;
  name: string;
  company: string | null;
  phone: string;
  email: string | null;
  city: string;
  district: string | null;
  timeline: string | null;
  budget: string | null;
  description: string | null;
  details: Record<string, unknown>;
  source: Record<string, string>;
  admin_note: string | null;
  channel: Channel;
  lang: "tr" | "en";
  tax_no: string | null;
  declaration_at: string | null;
  terms_version: string | null;
  verified_at: string | null;
  verify_note: string | null;
  /** Yapay zekâ ön kontrolü: ok | review | reject | error (null: yapılmadı). */
  ai_status: AiStatus | null;
  ai_reasons: string[];
  ai_checked_at: string | null;
  /** Müşteriye "talebiniz şu firmalara iletildi" e-postası gönderildiği zaman. */
  customer_notified_at: string | null;
  /** 7 gün sonraki "teklif aldınız mı?" e-postası ve müşterinin cevabı. */
  followup_sent_at: string | null;
  feedback: FeedbackKind | null;
  feedback_supplier_id: number | null;
  feedback_note: string | null;
  feedback_at: string | null;
  consent_note: string | null;
  consent_at: string;
  ip: string | null;
  user_agent: string | null;
  created_at: string;
  updated_at: string;
};

export type AiStatus = "ok" | "review" | "reject" | "error";

/** Müşteri geri bildirimi. */
export const FEEDBACK_KINDS = {
  isi_verdim: { tr: "İşi verdim", en: "I awarded the job", admin: "İşi verdi" },
  teklif_aldim: { tr: "Firmalar aradı, teklif aldım / bekliyorum", en: "Suppliers called; I received or am awaiting quotes", admin: "Teklif aldı" },
  aranmadim: { tr: "Henüz kimse aramadı", en: "Nobody has called me yet", admin: "Aranmadı" },
  vazgectim: { tr: "Vazgeçtim / ihtiyacım kalmadı", en: "I no longer need it", admin: "Vazgeçti" },
} as const;
export type FeedbackKind = keyof typeof FEEDBACK_KINDS;
export function isFeedbackKind(v: unknown): v is FeedbackKind {
  return typeof v === "string" && v in FEEDBACK_KINDS;
}

export type Attachment = { id: number; lead_id: number; original_name: string; stored_name: string; size: number; created_at: string };

export type Supplier = {
  id: number;
  name: string;
  contact_name: string | null;
  phone: string | null;
  email: string | null;
  city: string | null;
  categories: CategoryKey[];
  prices: Partial<Record<CategoryKey, number>>;
  notes: string | null;
  active: boolean;
  legal_name: string | null;
  tax_office: string | null;
  tax_no: string | null;
  billing_address: string | null;
  agreement_date: string | null;
  payment_days: number;
  monthly_fee: number;
  fee_waive_if_no_leads: boolean;
  application_id: number | null;
  /** Yapay zekâ onaylı talepler bu firmaya otomatik e-postayla gönderilsin mi? */
  auto_forward: boolean;
  /** Büyük projeler için talep ücreti (kategori bazında; boşsa normal ücret). */
  prices_big: Partial<Record<CategoryKey, number>>;
  created_at: string;
  updated_at: string;
};

export type LeadSale = {
  id: number;
  lead_id: number;
  supplier_id: number;
  supplier_name: string;
  supplier_phone: string | null;
  price: number;
  note: string | null;
  sent_at: string;
  status: SaleStatus;
  invoice_no: string | null;
  invoiced_at: string | null;
  paid_at: string | null;
  /** Otomatik iletildi mi ve e-posta ne zaman gönderildi? */
  auto: boolean;
  email_sent_at: string | null;
};

function parseJson<T>(v: unknown, fallback: T): T {
  if (typeof v !== "string") return fallback;
  try {
    return JSON.parse(v) as T;
  } catch {
    return fallback;
  }
}

function toLead(r: Record<string, unknown>): Lead {
  return {
    ...(r as unknown as Lead),
    id: Number(r.id),
    code: leadCode(Number(r.id)),
    details: parseJson(r.details, {}),
    source: parseJson(r.source, {}),
    ai_status: (r.ai_status as AiStatus | null) ?? null,
    ai_reasons: parseJson<string[]>(r.ai_reasons, []),
    feedback: isFeedbackKind(r.feedback) ? r.feedback : null,
    feedback_supplier_id: r.feedback_supplier_id == null ? null : Number(r.feedback_supplier_id),
  };
}

function toSupplier(r: Record<string, unknown>): Supplier {
  return {
    ...(r as unknown as Supplier),
    id: Number(r.id),
    categories: String(r.categories ?? "").split(",").filter(Boolean) as CategoryKey[],
    prices: parseJson(r.prices, {}),
    active: Number(r.active) === 1,
    payment_days: Number(r.payment_days ?? 15),
    monthly_fee: Number(r.monthly_fee ?? 0),
    fee_waive_if_no_leads: Number(r.fee_waive_if_no_leads ?? 1) === 1,
    application_id: r.application_id == null ? null : Number(r.application_id),
    auto_forward: Number(r.auto_forward ?? 0) === 1,
    prices_big: parseJson(r.prices_big, {}),
  };
}

/* ---------- Talepler ---------- */

export type NewLead = {
  category: CategoryKey;
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  timeline: string;
  budget: string;
  description: string;
  details: Record<string, unknown>;
  source: Record<string, string>;
  channel: Channel;
  lang?: "tr" | "en";
  taxNo?: string;
  declared?: boolean;
  termsVersion?: string;
  consentNote?: string;
  status?: LeadStatus;
  ip: string;
  userAgent: string;
};

export async function createLead(input: NewLead, files: { originalName: string; storedName: string; size: number }[] = []) {
  const now = nowIso();
  const res = await run(
    `INSERT INTO leads (category, status, channel, lang, tax_no, declaration_at, terms_version, consent_note, name, company, phone, email, city, district, timeline, budget, description, details, source, consent_at, ip, user_agent, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.category, input.status ?? "yeni", input.channel, input.lang ?? "tr", input.taxNo || null,
      input.declared ? now : null, input.declared ? (input.termsVersion ?? null) : null, input.consentNote || null, input.name, input.company || null, input.phone, input.email || null, input.city,
      input.district || null, input.timeline || null, input.budget || null, input.description || null,
      JSON.stringify(input.details), JSON.stringify(input.source), now, input.ip, input.userAgent, now, now,
    ],
  );
  const id = Number(res.lastInsertRowid);
  await addAttachments(id, files);
  return id;
}

export async function addAttachments(leadId: number, files: { originalName: string; storedName: string; size: number }[]) {
  if (files.length === 0) return;
  const now = nowIso();
  await batch(
    files.map((f) => ({
      sql: "INSERT INTO attachments (lead_id, original_name, stored_name, size, created_at) VALUES (?, ?, ?, ?, ?)",
      args: [leadId, f.originalName, f.storedName, f.size, now],
    })),
  );
}

export async function getLead(id: number): Promise<Lead | null> {
  const r = await one("SELECT * FROM leads WHERE id = ?", [id]);
  return r ? toLead(r) : null;
}

export type LeadListItem = Lead & { sale_count: number };

export async function listLeads(filter: { status?: string; category?: string; q?: string; limit?: number } = {}): Promise<LeadListItem[]> {
  const where: string[] = [];
  const args: Arg[] = [];
  if (filter.status) {
    where.push("l.status = ?");
    args.push(filter.status);
  }
  if (filter.category) {
    where.push("l.category = ?");
    args.push(filter.category);
  }
  if (filter.q) {
    const q = filter.q.trim();
    const idMatch = q.match(/^(?:tv-?)?0*(\d+)$/i);
    const digits = q.replace(/\D/g, "");
    const parts = ["l.name LIKE ?", "l.company LIKE ?", "l.email LIKE ?", "l.city LIKE ?"];
    const like = `%${q}%`;
    args.push(like, like, like, like);
    if (digits.length >= 4) {
      parts.push("l.phone LIKE ?");
      args.push(`%${digits.replace(/^(90|0)/, "")}%`);
    }
    if (idMatch) {
      parts.push("l.id = ?");
      args.push(Number(idMatch[1]));
    }
    where.push(`(${parts.join(" OR ")})`);
  }
  const rows = await all(
    `SELECT l.*, (SELECT COUNT(*) FROM lead_sales s WHERE s.lead_id = l.id) AS sale_count
     FROM leads l ${where.length ? "WHERE " + where.join(" AND ") : ""}
     ORDER BY l.created_at DESC LIMIT ?`,
    [...args, filter.limit ?? 200],
  );
  return rows.map((r) => ({ ...toLead(r), sale_count: Number(r.sale_count) }));
}

export async function countLeadsByStatus(): Promise<Record<string, number>> {
  const rows = await all<{ status: string; n: number }>("SELECT status, COUNT(*) AS n FROM leads GROUP BY status");
  return Object.fromEntries(rows.map((r) => [r.status, Number(r.n)]));
}

export async function updateLeadStatus(id: number, status: LeadStatus) {
  await run("UPDATE leads SET status = ?, updated_at = ? WHERE id = ?", [status, nowIso(), id]);
}

const FREE_MAIL = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com", "yandex.com", "icloud.com", "mail.ru", "hotmail.com.tr", "live.com", "msn.com", "protonmail.com", "proton.me", "yandex.com.tr", "windowslive.com"];

export type RiskSignal = { level: "warn" | "info" | "ok"; text: string };

/** Sahte / şüpheli talep için otomatik işaretler (karar sizin; bunlar yalnızca ipucudur). */
export async function leadRiskSignals(lead: Lead): Promise<RiskSignal[]> {
  const out: RiskSignal[] = [];
  const [samePhone, sameIp] = await Promise.all([
    all<{ id: number; name: string; status: string }>("SELECT id, name, status FROM leads WHERE phone = ? AND id != ? ORDER BY id DESC LIMIT 20", [lead.phone, lead.id]),
    lead.ip && lead.ip !== "panel" && lead.ip !== "bilinmiyor"
      ? one<{ n: number }>(
          "SELECT COUNT(*) AS n FROM leads WHERE ip = ? AND id != ? AND created_at >= ? AND created_at <= ?",
          [lead.ip, lead.id, new Date(new Date(lead.created_at).getTime() - 86400_000).toISOString(), new Date(new Date(lead.created_at).getTime() + 86400_000).toISOString()],
        )
      : Promise.resolve(null),
  ]);
  const norm = (x: string) => x.toLocaleLowerCase("tr").replace(/\s+/g, " ").trim();
  const otherNames = samePhone.filter((x) => norm(String(x.name)) !== norm(lead.name));
  if (otherNames.length) {
    out.push({ level: "warn", text: `Bu telefon başka isimle de talep bırakmış: ${otherNames.slice(0, 3).map((x) => `${leadCode(Number(x.id))} (${x.name})`).join(", ")}` });
  }
  const invalidBefore = samePhone.filter((x) => x.status === "gecersiz");
  if (invalidBefore.length) out.push({ level: "warn", text: `Bu numaradan daha önce geçersiz sayılan talep var: ${invalidBefore.map((x) => leadCode(Number(x.id))).join(", ")}` });
  if (samePhone.length && !otherNames.length && !invalidBefore.length) out.push({ level: "info", text: `Aynı müşterinin önceki talepleri: ${samePhone.slice(0, 3).map((x) => leadCode(Number(x.id))).join(", ")}` });
  // Mobil operatörler çok sayıda kullanıcıyı aynı IP'den çıkarır; birkaç talep normaldir, çok sayıda talep şüphelidir.
  const ipCount = Number(sameIp?.n ?? 0);
  if (ipCount >= 3) out.push({ level: "warn", text: `Aynı IP adresinden ±24 saat içinde ${ipCount} talep daha gelmiş` });
  else if (ipCount > 0) out.push({ level: "info", text: `Aynı IP adresinden ±24 saat içinde ${ipCount} talep daha var (mobil hatlarda normal olabilir)` });
  const domain = (lead.email ?? "").split("@")[1]?.toLowerCase();
  if (!lead.email) out.push({ level: "info", text: "E-posta verilmemiş" });
  else if (domain && FREE_MAIL.includes(domain)) out.push({ level: "info", text: `Kurumsal olmayan e-posta (${domain})` });
  if (!lead.company) out.push({ level: "info", text: "Firma adı verilmemiş" });
  if (lead.tax_no) out.push({ level: "ok", text: `Vergi no verilmiş ve biçimi geçerli (${lead.tax_no}); GİB'den unvanla eşleşmesini kontrol edin` });
  if (lead.phone.startsWith("+")) out.push({ level: "info", text: "Yurt dışı telefon numarası" });

  // Yapay zekâ ad ve telefonu görmez; bariz deneme / uydurma değerleri burada yakalanır.
  const fake = /\b(test|deneme|asd+f*|qwe+r*t*y*|xxx+|aaa+|sahte|fake)\b/i;
  if (fake.test(lead.name) || (lead.company && fake.test(lead.company))) out.push({ level: "warn", text: "Ad veya firma adı deneme / uydurma gibi görünüyor" });
  const digits = lead.phone.replace(/\D/g, "");
  if (digits.endsWith("5321234567") || /^(\d)\1{6,}/.test(digits.slice(-7)) || /(0123456|1234567|9876543)$/.test(digits)) {
    out.push({ level: "warn", text: "Telefon numarası örnek / uydurma gibi görünüyor" });
  }

  // Yapay zekâ ön kontrolü
  if (lead.ai_status) {
    const why = lead.ai_reasons.length ? `: ${lead.ai_reasons.join(" ")}` : "";
    if (lead.ai_status === "reject") out.push({ level: "warn", text: `Yapay zekâ şüpheli buldu${why}` });
    else if (lead.ai_status === "review") out.push({ level: "info", text: `Yapay zekâ incelenmesini öneriyor${why}` });
    else if (lead.ai_status === "ok") out.push({ level: "ok", text: `Yapay zekâ uygun buldu${why}` });
    else out.push({ level: "info", text: lead.ai_reasons[0] ?? "Yapay zekâ kontrolü yapılamadı" });
  }
  return out;
}

export async function updateLeadNote(id: number, note: string) {
  await run("UPDATE leads SET admin_note = ?, updated_at = ? WHERE id = ?", [note || null, nowIso(), id]);
}

export async function deleteLead(id: number) {
  await batch([
    { sql: "DELETE FROM attachments WHERE lead_id = ?", args: [id] },
    { sql: "DELETE FROM lead_sales WHERE lead_id = ?", args: [id] },
    { sql: "DELETE FROM leads WHERE id = ?", args: [id] },
  ]);
}

export async function listAttachments(leadId: number): Promise<Attachment[]> {
  const rows = await all("SELECT * FROM attachments WHERE lead_id = ? ORDER BY id", [leadId]);
  return rows.map((r) => ({ ...(r as unknown as Attachment), id: Number(r.id), lead_id: Number(r.lead_id), size: Number(r.size) }));
}

export async function getAttachment(id: number): Promise<Attachment | null> {
  const r = await one("SELECT * FROM attachments WHERE id = ?", [id]);
  return r ? { ...(r as unknown as Attachment), id: Number(r.id), lead_id: Number(r.lead_id), size: Number(r.size) } : null;
}

/* ---------- Firmalar ---------- */

export type SupplierInput = {
  name: string;
  contact_name: string;
  phone: string;
  email: string;
  city: string;
  categories: CategoryKey[];
  prices: Partial<Record<CategoryKey, number>>;
  notes: string;
  legal_name: string;
  tax_office: string;
  tax_no: string;
  billing_address: string;
  agreement_date: string;
  payment_days: number;
  monthly_fee: number;
  fee_waive_if_no_leads: boolean;
  auto_forward: boolean;
  prices_big: Partial<Record<CategoryKey, number>>;
  application_id?: number | null;
};

export type SupplierWithTotals = Supplier & { sale_count: number; billed: number; to_invoice: number; receivable: number };

export async function listSuppliers(opts: { activeOnly?: boolean } = {}): Promise<SupplierWithTotals[]> {
  const rows = await all(
    `SELECT s.*,
       (SELECT COUNT(*) FROM lead_sales x WHERE x.supplier_id = s.id AND x.status != 'iptal') AS sale_count,
       (SELECT COALESCE(SUM(price), 0) FROM lead_sales x WHERE x.supplier_id = s.id AND x.status != 'iptal') AS billed,
       (SELECT COALESCE(SUM(price), 0) FROM lead_sales x WHERE x.supplier_id = s.id AND x.status = 'iletildi') AS to_invoice,
       (SELECT COALESCE(SUM(price), 0) FROM lead_sales x WHERE x.supplier_id = s.id AND x.status = 'faturalandi') AS receivable
     FROM suppliers s ${opts.activeOnly ? "WHERE s.active = 1" : ""}
     ORDER BY s.active DESC, s.name COLLATE NOCASE`,
  );
  return rows.map((r) => ({
    ...toSupplier(r),
    sale_count: Number(r.sale_count),
    billed: Number(r.billed),
    to_invoice: Number(r.to_invoice),
    receivable: Number(r.receivable),
  }));
}

export async function getSupplier(id: number): Promise<Supplier | null> {
  const r = await one("SELECT * FROM suppliers WHERE id = ?", [id]);
  return r ? toSupplier(r) : null;
}

export async function createSupplier(input: SupplierInput): Promise<number> {
  const now = nowIso();
  const res = await run(
    `INSERT INTO suppliers (name, contact_name, phone, email, city, categories, prices, notes, legal_name, tax_office, tax_no, billing_address, agreement_date, payment_days, monthly_fee, fee_waive_if_no_leads, auto_forward, prices_big, application_id, active, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
    [
      input.name, input.contact_name || null, input.phone || null, input.email || null, input.city || null,
      input.categories.join(","), JSON.stringify(input.prices), input.notes || null,
      input.legal_name || null, input.tax_office || null, input.tax_no || null, input.billing_address || null,
      input.agreement_date || null, input.payment_days, input.monthly_fee, input.fee_waive_if_no_leads ? 1 : 0, input.auto_forward ? 1 : 0,
      JSON.stringify(input.prices_big), input.application_id ?? null, now, now,
    ],
  );
  return Number(res.lastInsertRowid);
}

export async function updateSupplier(id: number, input: SupplierInput & { active: boolean }) {
  await run(
    `UPDATE suppliers SET name = ?, contact_name = ?, phone = ?, email = ?, city = ?, categories = ?, prices = ?, notes = ?,
       legal_name = ?, tax_office = ?, tax_no = ?, billing_address = ?, agreement_date = ?, payment_days = ?,
       monthly_fee = ?, fee_waive_if_no_leads = ?, auto_forward = ?, prices_big = ?, active = ?, updated_at = ?
     WHERE id = ?`,
    [
      input.name, input.contact_name || null, input.phone || null, input.email || null, input.city || null,
      input.categories.join(","), JSON.stringify(input.prices), input.notes || null,
      input.legal_name || null, input.tax_office || null, input.tax_no || null, input.billing_address || null,
      input.agreement_date || null, input.payment_days, input.monthly_fee, input.fee_waive_if_no_leads ? 1 : 0,
      input.auto_forward ? 1 : 0, JSON.stringify(input.prices_big), input.active ? 1 : 0, nowIso(), id,
    ],
  );
}

/* ---------- Talep satışları (firmaya iletilen talepler) ---------- */

const SALE_SELECT = `SELECT ls.*, s.name AS supplier_name, s.phone AS supplier_phone
  FROM lead_sales ls JOIN suppliers s ON s.id = ls.supplier_id`;

function toSale(r: Record<string, unknown>): LeadSale {
  return {
    ...(r as unknown as LeadSale),
    id: Number(r.id),
    lead_id: Number(r.lead_id),
    supplier_id: Number(r.supplier_id),
    price: Number(r.price),
    status: (r.status as SaleStatus) ?? "iletildi",
    auto: Number(r.auto ?? 0) === 1,
    email_sent_at: (r.email_sent_at as string | null) ?? null,
  };
}

export async function listSalesForLead(leadId: number): Promise<LeadSale[]> {
  const rows = await all(`${SALE_SELECT} WHERE ls.lead_id = ? ORDER BY ls.sent_at`, [leadId]);
  return rows.map(toSale);
}

export type SupplierSale = LeadSale & { lead_category: CategoryKey; lead_city: string; lead_company: string | null; lead_name: string };

export async function listSalesForSupplier(supplierId: number, range?: { from: string; to: string }): Promise<SupplierSale[]> {
  const rows = await all(
    `SELECT ls.*, s.name AS supplier_name, s.phone AS supplier_phone, l.category AS lead_category, l.city AS lead_city, l.company AS lead_company, l.name AS lead_name
     FROM lead_sales ls JOIN suppliers s ON s.id = ls.supplier_id JOIN leads l ON l.id = ls.lead_id
     WHERE ls.supplier_id = ? ${range ? "AND ls.sent_at >= ? AND ls.sent_at < ?" : ""} ORDER BY ls.sent_at ASC`,
    range ? [supplierId, range.from, range.to] : [supplierId],
  );
  return rows.map((r) => ({ ...toSale(r), lead_category: r.lead_category as CategoryKey, lead_city: String(r.lead_city), lead_company: (r.lead_company as string) ?? null, lead_name: String(r.lead_name) }));
}

export async function addSale(leadId: number, supplierId: number, price: number, note: string, opts: { auto?: boolean; emailSentAt?: string } = {}) {
  await run(
    `INSERT INTO lead_sales (lead_id, supplier_id, price, note, sent_at, auto, email_sent_at) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(lead_id, supplier_id) DO UPDATE SET price = excluded.price, note = excluded.note`,
    [leadId, supplierId, price, note || null, nowIso(), opts.auto ? 1 : 0, opts.emailSentAt ?? null],
  );
}

/** Yapay zekâ ön kontrolünün sonucunu kaydeder. */
export async function saveAiVerdict(leadId: number, status: AiStatus, reasons: string[]) {
  await run("UPDATE leads SET ai_status = ?, ai_reasons = ?, ai_checked_at = ?, updated_at = ? WHERE id = ?", [
    status, JSON.stringify(reasons.slice(0, 5)), nowIso(), nowIso(), leadId,
  ]);
}

/**
 * Otomatik iletim için uygun firmalar: aktif, otomatik iletimi açık, e-postası olan ve kategoriye hizmet veren.
 * İşler adil dağılsın diye bu ay en az talep almış olanlar önce gelir.
 */
export async function autoForwardSuppliers(category: CategoryKey, limit: number): Promise<Supplier[]> {
  const monthStart = new Date();
  monthStart.setUTCDate(1);
  monthStart.setUTCHours(0, 0, 0, 0);
  const rows = await all(
    `SELECT s.*, (SELECT COUNT(*) FROM lead_sales x WHERE x.supplier_id = s.id AND x.sent_at >= ?) AS month_count
     FROM suppliers s
     WHERE s.active = 1 AND s.auto_forward = 1 AND COALESCE(s.email, '') != ''
     ORDER BY month_count ASC, s.id ASC`,
    [monthStart.toISOString()],
  );
  return rows.map(toSupplier).filter((s) => s.categories.includes(category)).slice(0, limit);
}

export async function setSaleStatus(id: number, status: SaleStatus) {
  await run(
    `UPDATE lead_sales SET status = ?,
       paid_at = CASE WHEN ? = 'odendi' THEN COALESCE(paid_at, ?) ELSE NULL END
     WHERE id = ?`,
    [status, status, nowIso(), id],
  );
}

/** Bir firmanın belirli aydaki faturalanmamış iletimlerini faturalandı yapar. */
export async function markMonthInvoiced(supplierId: number, range: { from: string; to: string }, invoiceNo: string, invoiceDate: string) {
  return run(
    `UPDATE lead_sales SET status = 'faturalandi', invoice_no = ?, invoiced_at = ?
     WHERE supplier_id = ? AND status = 'iletildi' AND sent_at >= ? AND sent_at < ?`,
    [invoiceNo || null, invoiceDate || null, supplierId, range.from, range.to],
  );
}

/** Bir firmanın belirli aydaki ücretli iletimlerini ödendi yapar. */
export async function markMonthPaid(supplierId: number, range: { from: string; to: string }) {
  return run(
    `UPDATE lead_sales SET status = 'odendi', paid_at = ?
     WHERE supplier_id = ? AND status IN ('iletildi', 'faturalandi') AND sent_at >= ? AND sent_at < ?`,
    [nowIso(), supplierId, range.from, range.to],
  );
}

export async function deleteSale(id: number) {
  await run("DELETE FROM lead_sales WHERE id = ?", [id]);
}

/* ---------- Firma başvuruları ---------- */

export type SupplierApplication = {
  id: number;
  company: string;
  contact_name: string;
  phone: string;
  email: string | null;
  city: string | null;
  categories: CategoryKey[];
  message: string | null;
  status: string;
  lang: "tr" | "en";
  legal_name: string | null;
  tax_office: string | null;
  tax_no: string | null;
  website: string | null;
  consent_at: string;
  declaration_at: string | null;
  terms_accepted_at: string | null;
  terms_version: string | null;
  ip: string | null;
  user_agent: string | null;
  created_at: string;
};

export type ApplicationFile = { id: number; application_id: number; kind: string; original_name: string; stored_name: string; size: number; created_at: string };

function toApplication(r: Record<string, unknown>): SupplierApplication {
  return {
    ...(r as unknown as SupplierApplication),
    id: Number(r.id),
    categories: String(r.categories ?? "").split(",").filter(Boolean) as CategoryKey[],
  };
}

export async function createApplication(input: {
  company: string; contact_name: string; phone: string; email: string; city: string; categories: CategoryKey[]; message: string;
  ip: string; userAgent: string; lang?: "tr" | "en"; legal_name: string; tax_office: string; tax_no: string; website: string;
  termsVersion: string;
}) {
  const now = nowIso();
  const res = await run(
    `INSERT INTO supplier_applications (company, contact_name, phone, email, city, categories, message, consent_at, ip, created_at, lang,
       legal_name, tax_office, tax_no, website, declaration_at, terms_accepted_at, terms_version, user_agent)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.company, input.contact_name, input.phone, input.email || null, input.city || null, input.categories.join(","),
      input.message || null, now, input.ip, now, input.lang ?? "tr",
      input.legal_name, input.tax_office, input.tax_no, input.website || null, now, now, input.termsVersion, input.userAgent,
    ],
  );
  return Number(res.lastInsertRowid);
}

export async function addApplicationFiles(applicationId: number, kind: string, files: { originalName: string; storedName: string; size: number }[]) {
  if (files.length === 0) return;
  const now = nowIso();
  await batch(
    files.map((f) => ({
      sql: "INSERT INTO application_files (application_id, kind, original_name, stored_name, size, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      args: [applicationId, kind, f.originalName, f.storedName, f.size, now],
    })),
  );
}

export async function listApplicationFiles(applicationId: number): Promise<ApplicationFile[]> {
  const rows = await all("SELECT * FROM application_files WHERE application_id = ? ORDER BY id", [applicationId]);
  return rows.map((r) => ({ ...(r as unknown as ApplicationFile), id: Number(r.id), application_id: Number(r.application_id), size: Number(r.size) }));
}

export async function getApplicationFile(id: number): Promise<ApplicationFile | null> {
  const r = await one("SELECT * FROM application_files WHERE id = ?", [id]);
  return r ? { ...(r as unknown as ApplicationFile), id: Number(r.id), application_id: Number(r.application_id), size: Number(r.size) } : null;
}

export async function listApplications(status = "yeni"): Promise<SupplierApplication[]> {
  const rows = await all("SELECT * FROM supplier_applications WHERE status = ? ORDER BY created_at DESC", [status]);
  return rows.map(toApplication);
}

export async function getApplication(id: number): Promise<SupplierApplication | null> {
  const r = await one("SELECT * FROM supplier_applications WHERE id = ?", [id]);
  return r ? toApplication(r) : null;
}

export async function setApplicationStatus(id: number, status: "eklendi" | "arsiv") {
  await run("UPDATE supplier_applications SET status = ? WHERE id = ?", [status, id]);
}

/* ---------- Özet (dashboard) ---------- */

export async function getStats(monthStart: string) {
  const [monthLeads, byCategory, newCount, monthSales, open, sources] = await Promise.all([
    one<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE created_at >= ? AND status != 'gecersiz'", [monthStart]),
    all<{ category: string; n: number }>("SELECT category, COUNT(*) AS n FROM leads WHERE created_at >= ? AND status != 'gecersiz' GROUP BY category", [monthStart]),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE status = 'yeni'"),
    one<{ n: number; total: number }>(
      "SELECT COUNT(*) AS n, COALESCE(SUM(price), 0) AS total FROM lead_sales WHERE sent_at >= ? AND status != 'iptal'",
      [monthStart],
    ),
    one<{ to_invoice: number; receivable: number }>(
      `SELECT COALESCE(SUM(CASE WHEN status = 'iletildi' THEN price ELSE 0 END), 0) AS to_invoice,
              COALESCE(SUM(CASE WHEN status = 'faturalandi' THEN price ELSE 0 END), 0) AS receivable
       FROM lead_sales`,
    ),
    all<{ src: string; campaign: string; n: number }>(
      `SELECT CASE
                WHEN channel != 'form' THEN 'elle:' || channel
                ELSE COALESCE(NULLIF(json_extract(source, '$.utm_source'), ''), CASE WHEN json_extract(source, '$.gclid') IS NOT NULL THEN 'google (gclid)' ELSE 'doğrudan / organik' END)
              END AS src,
              CASE WHEN channel != 'form' THEN '' ELSE COALESCE(json_extract(source, '$.utm_campaign'), '') END AS campaign,
              COUNT(*) AS n
       FROM leads WHERE created_at >= ? AND status != 'gecersiz'
       GROUP BY src, campaign ORDER BY n DESC LIMIT 10`,
      [monthStart],
    ),
  ]);
  return {
    monthLeads: Number(monthLeads?.n ?? 0),
    byCategory: Object.fromEntries(byCategory.map((r) => [r.category, Number(r.n)])) as Record<string, number>,
    newCount: Number(newCount?.n ?? 0),
    monthSalesCount: Number(monthSales?.n ?? 0),
    monthSalesTotal: Number(monthSales?.total ?? 0),
    toInvoiceTotal: Number(open?.to_invoice ?? 0),
    receivableTotal: Number(open?.receivable ?? 0),
    sources: sources.map((x) => {
      const src = String(x.src);
      const label = src.startsWith("elle:") ? `Elle · ${CHANNELS[src.slice(5) as Channel] ?? src.slice(5)}` : src;
      return { src: label, campaign: String(x.campaign), n: Number(x.n) };
    }),
  };
}

/* ---------- Metin özetleri (bildirim / WhatsApp) ---------- */

/** Kişisel veri içermeyen kısa özet (Telegram gibi yurt dışı servisler için). */
export function leadBriefText(lead: Lead) {
  const lines = [`${CATEGORIES[lead.category].label} · ${lead.city}`];
  const first = DETAIL_FIELDS[lead.category][0];
  const v = first ? formatDetailValue(first, lead.details[first.key]) : "";
  if (v) lines.push(`${first.label}: ${v}`);
  if (lead.timeline) lines.push(`Zaman: ${optionLabel(lead.category === "raf" ? ZAMAN_SECENEKLERI : TESLIM_SECENEKLERI, lead.timeline)}`);
  if (lead.lang === "en") lines.push("Dil: İngilizce");
  lines.push(`Ayrıntılar panelde: ${site.url}/admin/talepler/${lead.id}`);
  return lines.join("\n");
}

export function leadSummaryText(lead: Lead, opts: { includeContact: boolean; adminUrl?: boolean } = { includeContact: true }) {
  const lines: string[] = [];
  lines.push(`${site.name} · ${requestTitle(lead)} talebi (${lead.code})`);
  if (lead.lang === "en") lines.push("Dil: İngilizce (müşteri İngilizce iletişim bekliyor olabilir)");
  lines.push(`Konum: ${lead.city}${lead.district ? " / " + lead.district : ""}`);
  // Otomasyon taleplerinde zaman, ayrıntılardaki "Teslim beklentisi" satırında yer alır.
  if (lead.timeline && lead.category === "raf") lines.push(`Zaman: ${optionLabel(ZAMAN_SECENEKLERI, lead.timeline)}`);
  if (lead.budget) lines.push(`Bütçe: ${optionLabel(BUTCE_SECENEKLERI, lead.budget)}`);
  for (const f of DETAIL_FIELDS[lead.category]) {
    const v = formatDetailValue(f, lead.details[f.key]);
    if (v) lines.push(f.multiline ? `${f.label}:\n${v}` : `${f.label}: ${v}`);
  }
  if (lead.description) lines.push(`Açıklama: ${lead.description}`);
  if (opts.includeContact) {
    lines.push("");
    lines.push(`Firma: ${lead.company || "-"}`);
    if (lead.tax_no) lines.push(`Vergi no: ${lead.tax_no}`);
    lines.push(`Yetkili: ${lead.name}`);
    lines.push(`Telefon: ${formatPhone(lead.phone)}`);
    if (lead.email) lines.push(`E-posta: ${lead.email}`);
    lines.push("");
    lines.push(`Lütfen müşteriyle en kısa sürede iletişime geçin ve ${site.name} aracılığıyla ulaştığınızı belirtin.`);
  } else {
    lines.push("");
    lines.push("İletişim bilgileri onayınızdan sonra paylaşılacaktır.");
  }
  lines.push(`Tarih: ${formatDate(lead.created_at)}`);
  if (opts.adminUrl) lines.push(`${site.url}/admin/talepler/${lead.id}`);
  return lines.join("\n");
}

/* ---------- Büyük proje, müşteri bildirimi ve geri bildirim ---------- */

function firstNumber(v: unknown): number {
  const m = String(v ?? "").replace(/(\d)[.\s](?=\d{3}\b)/g, "$1").match(/\d+/);
  return m ? Number(m[0]) : 0;
}

/**
 * Büyük proje mi? (Firmaya daha yüksek talep ücretiyle satılır.)
 * Raf: mezanin, 1.000+ palet/göz, 3.000 m²+ depo veya 500.000 TL+ bütçe. Otomasyon: proje veya pano imalatı.
 */
export function isBigProject(lead: Pick<Lead, "category" | "details" | "budget">): boolean {
  const d = lead.details ?? {};
  if (lead.category === "raf") {
    const area = Number(String(d.depoEn ?? "").replace(",", ".")) * Number(String(d.depoBoy ?? "").replace(",", "."));
    return d.rafTipi === "mezanin" || firstNumber(d.kapasite) >= 1000 || area >= 3000 || lead.budget === "500k-2m" || lead.budget === "2m+";
  }
  if (lead.category === "urun") return firstNumber(d.adet) >= 50;
  return d.talepTuru === "proje" || d.talepTuru === "pano";
}

/** Bu talep için bu firmadan alınacak ücret (büyük projede, girilmişse büyük proje ücreti). */
export function priceFor(supplier: Pick<Supplier, "prices" | "prices_big">, lead: Pick<Lead, "category" | "details" | "budget">): number {
  const big = isBigProject(lead) ? supplier.prices_big[lead.category] ?? 0 : 0;
  return big > 0 ? big : supplier.prices[lead.category] ?? 0;
}

export async function markCustomerNotified(leadId: number) {
  await run("UPDATE leads SET customer_notified_at = ? WHERE id = ?", [nowIso(), leadId]);
}

export async function markFollowupSent(leadId: number) {
  await run("UPDATE leads SET followup_sent_at = ? WHERE id = ?", [nowIso(), leadId]);
}

export async function saveFeedback(leadId: number, kind: FeedbackKind, supplierId: number | null, note: string) {
  await run("UPDATE leads SET feedback = ?, feedback_supplier_id = ?, feedback_note = ?, feedback_at = ?, updated_at = ? WHERE id = ?", [
    kind, supplierId, note || null, nowIso(), nowIso(), leadId,
  ]);
}

/** "Teklif aldınız mı?" e-postası gönderilecek talepler: firmaya iletileli 7-30 gün olmuş, e-postası olan, cevapsız. */
export async function leadsDueForFollowup(now = new Date()): Promise<Lead[]> {
  const day = 86400_000;
  const rows = await all(
    `SELECT l.* FROM leads l
     WHERE l.status = 'gonderildi' AND COALESCE(l.email, '') != ''
       AND l.followup_sent_at IS NULL AND l.feedback IS NULL
       AND (SELECT MIN(sent_at) FROM lead_sales x WHERE x.lead_id = l.id AND x.status != 'iptal') BETWEEN ? AND ?
     ORDER BY l.id LIMIT 50`,
    [new Date(now.getTime() - 30 * day).toISOString(), new Date(now.getTime() - 7 * day).toISOString()],
  );
  return rows.map(toLead);
}

export type SupplierPerformance = { forwarded: number; answered: number; won: number; notCalled: number; quoted: number };

/** Bir firmaya iletilen taleplerde müşterilerin geri bildirimi (isteğe bağlı tarih aralığı). */
export async function supplierPerformance(supplierId: number, range?: { from: string; to: string }): Promise<SupplierPerformance> {
  const r = await one<Record<string, number>>(
    `SELECT COUNT(*) AS forwarded,
       SUM(CASE WHEN l.feedback IS NOT NULL THEN 1 ELSE 0 END) AS answered,
       SUM(CASE WHEN l.feedback = 'isi_verdim' AND l.feedback_supplier_id = ? THEN 1 ELSE 0 END) AS won,
       SUM(CASE WHEN l.feedback = 'aranmadim' THEN 1 ELSE 0 END) AS notCalled,
       SUM(CASE WHEN l.feedback IN ('teklif_aldim', 'isi_verdim') THEN 1 ELSE 0 END) AS quoted
     FROM lead_sales ls JOIN leads l ON l.id = ls.lead_id
     WHERE ls.supplier_id = ? AND ls.status != 'iptal' ${range ? "AND ls.sent_at >= ? AND ls.sent_at < ?" : ""}`,
    range ? [supplierId, supplierId, range.from, range.to] : [supplierId, supplierId],
  );
  return {
    forwarded: Number(r?.forwarded ?? 0),
    answered: Number(r?.answered ?? 0),
    won: Number(r?.won ?? 0),
    notCalled: Number(r?.notCalled ?? 0),
    quoted: Number(r?.quoted ?? 0),
  };
}
