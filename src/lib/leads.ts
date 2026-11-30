import "server-only";
import type { InValue } from "@libsql/client";
import { all, one, run, nowIso, getDb } from "./db";
import { CATEGORIES, DETAIL_FIELDS, ZAMAN_SECENEKLERI, BUTCE_SECENEKLERI, formatDetailValue, optionLabel, type CategoryKey, type LeadStatus } from "./catalog";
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
  consent_at: string;
  ip: string | null;
  user_agent: string | null;
  created_at: string;
  updated_at: string;
};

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
  paid: boolean;
  paid_at: string | null;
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
  };
}

function toSupplier(r: Record<string, unknown>): Supplier {
  return {
    ...(r as unknown as Supplier),
    id: Number(r.id),
    categories: String(r.categories ?? "").split(",").filter(Boolean) as CategoryKey[],
    prices: parseJson(r.prices, {}),
    active: Number(r.active) === 1,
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
  ip: string;
  userAgent: string;
};

export async function createLead(input: NewLead, files: { originalName: string; storedName: string; size: number }[] = []) {
  const now = nowIso();
  const res = await run(
    `INSERT INTO leads (category, name, company, phone, email, city, district, timeline, budget, description, details, source, consent_at, ip, user_agent, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.category, input.name, input.company || null, input.phone, input.email || null, input.city,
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
  const db = await getDb();
  const now = nowIso();
  await db.batch(
    files.map((f) => ({
      sql: "INSERT INTO attachments (lead_id, original_name, stored_name, size, created_at) VALUES (?, ?, ?, ?, ?)",
      args: [leadId, f.originalName, f.storedName, f.size, now],
    })),
    "write",
  );
}

export async function getLead(id: number): Promise<Lead | null> {
  const r = await one("SELECT * FROM leads WHERE id = ?", [id]);
  return r ? toLead(r) : null;
}

export type LeadListItem = Lead & { sale_count: number };

export async function listLeads(filter: { status?: string; category?: string; q?: string; limit?: number } = {}): Promise<LeadListItem[]> {
  const where: string[] = [];
  const args: InValue[] = [];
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

export async function updateLeadNote(id: number, note: string) {
  await run("UPDATE leads SET admin_note = ?, updated_at = ? WHERE id = ?", [note || null, nowIso(), id]);
}

export async function deleteLead(id: number) {
  const db = await getDb();
  await db.batch(
    [
      { sql: "DELETE FROM attachments WHERE lead_id = ?", args: [id] },
      { sql: "DELETE FROM lead_sales WHERE lead_id = ?", args: [id] },
      { sql: "DELETE FROM leads WHERE id = ?", args: [id] },
    ],
    "write",
  );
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
};

export async function listSuppliers(opts: { activeOnly?: boolean } = {}): Promise<(Supplier & { sale_count: number; billed: number; unpaid: number })[]> {
  const rows = await all(
    `SELECT s.*,
       (SELECT COUNT(*) FROM lead_sales x WHERE x.supplier_id = s.id) AS sale_count,
       (SELECT COALESCE(SUM(price), 0) FROM lead_sales x WHERE x.supplier_id = s.id) AS billed,
       (SELECT COALESCE(SUM(price), 0) FROM lead_sales x WHERE x.supplier_id = s.id AND x.paid = 0) AS unpaid
     FROM suppliers s ${opts.activeOnly ? "WHERE s.active = 1" : ""}
     ORDER BY s.active DESC, s.name COLLATE NOCASE`,
  );
  return rows.map((r) => ({ ...toSupplier(r), sale_count: Number(r.sale_count), billed: Number(r.billed), unpaid: Number(r.unpaid) }));
}

export async function getSupplier(id: number): Promise<Supplier | null> {
  const r = await one("SELECT * FROM suppliers WHERE id = ?", [id]);
  return r ? toSupplier(r) : null;
}

export async function createSupplier(input: SupplierInput): Promise<number> {
  const now = nowIso();
  const res = await run(
    `INSERT INTO suppliers (name, contact_name, phone, email, city, categories, prices, notes, active, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
    [
      input.name, input.contact_name || null, input.phone || null, input.email || null, input.city || null,
      input.categories.join(","), JSON.stringify(input.prices), input.notes || null, now, now,
    ],
  );
  return Number(res.lastInsertRowid);
}

export async function updateSupplier(id: number, input: SupplierInput & { active: boolean }) {
  await run(
    `UPDATE suppliers SET name = ?, contact_name = ?, phone = ?, email = ?, city = ?, categories = ?, prices = ?, notes = ?, active = ?, updated_at = ?
     WHERE id = ?`,
    [
      input.name, input.contact_name || null, input.phone || null, input.email || null, input.city || null,
      input.categories.join(","), JSON.stringify(input.prices), input.notes || null, input.active ? 1 : 0, nowIso(), id,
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
    paid: Number(r.paid) === 1,
  };
}

export async function listSalesForLead(leadId: number): Promise<LeadSale[]> {
  const rows = await all(`${SALE_SELECT} WHERE ls.lead_id = ? ORDER BY ls.sent_at`, [leadId]);
  return rows.map(toSale);
}

export async function listSalesForSupplier(supplierId: number): Promise<(LeadSale & { lead_category: CategoryKey; lead_city: string; lead_company: string | null; lead_name: string })[]> {
  const rows = await all(
    `SELECT ls.*, s.name AS supplier_name, s.phone AS supplier_phone, l.category AS lead_category, l.city AS lead_city, l.company AS lead_company, l.name AS lead_name
     FROM lead_sales ls JOIN suppliers s ON s.id = ls.supplier_id JOIN leads l ON l.id = ls.lead_id
     WHERE ls.supplier_id = ? ORDER BY ls.sent_at DESC`,
    [supplierId],
  );
  return rows.map((r) => ({ ...toSale(r), lead_category: r.lead_category as CategoryKey, lead_city: String(r.lead_city), lead_company: (r.lead_company as string) ?? null, lead_name: String(r.lead_name) }));
}

export async function addSale(leadId: number, supplierId: number, price: number, note: string) {
  await run(
    `INSERT INTO lead_sales (lead_id, supplier_id, price, note, sent_at) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(lead_id, supplier_id) DO UPDATE SET price = excluded.price, note = excluded.note`,
    [leadId, supplierId, price, note || null, nowIso()],
  );
}

export async function setSalePaid(id: number, paid: boolean) {
  await run("UPDATE lead_sales SET paid = ?, paid_at = ? WHERE id = ?", [paid ? 1 : 0, paid ? nowIso() : null, id]);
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
  created_at: string;
};

export async function createApplication(input: {
  company: string; contact_name: string; phone: string; email: string; city: string; categories: CategoryKey[]; message: string; ip: string;
}) {
  const now = nowIso();
  const res = await run(
    `INSERT INTO supplier_applications (company, contact_name, phone, email, city, categories, message, consent_at, ip, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [input.company, input.contact_name, input.phone, input.email || null, input.city || null, input.categories.join(","), input.message || null, now, input.ip, now],
  );
  return Number(res.lastInsertRowid);
}

export async function listApplications(status = "yeni"): Promise<SupplierApplication[]> {
  const rows = await all("SELECT * FROM supplier_applications WHERE status = ? ORDER BY created_at DESC", [status]);
  return rows.map((r) => ({
    ...(r as unknown as SupplierApplication),
    id: Number(r.id),
    categories: String(r.categories ?? "").split(",").filter(Boolean) as CategoryKey[],
  }));
}

export async function getApplication(id: number) {
  const list = await all("SELECT * FROM supplier_applications WHERE id = ?", [id]);
  const r = list[0];
  if (!r) return null;
  return { ...(r as unknown as SupplierApplication), id: Number(r.id), categories: String(r.categories ?? "").split(",").filter(Boolean) as CategoryKey[] };
}

export async function setApplicationStatus(id: number, status: "eklendi" | "arsiv") {
  await run("UPDATE supplier_applications SET status = ? WHERE id = ?", [status, id]);
}

/* ---------- Özet (dashboard) ---------- */

export async function getStats(monthStart: string) {
  const [monthLeads, byCategory, newCount, monthSales, unpaid, sources] = await Promise.all([
    one<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE created_at >= ? AND status != 'gecersiz'", [monthStart]),
    all<{ category: string; n: number }>("SELECT category, COUNT(*) AS n FROM leads WHERE created_at >= ? AND status != 'gecersiz' GROUP BY category", [monthStart]),
    one<{ n: number }>("SELECT COUNT(*) AS n FROM leads WHERE status = 'yeni'"),
    one<{ n: number; total: number; paid: number }>(
      "SELECT COUNT(*) AS n, COALESCE(SUM(price), 0) AS total, COALESCE(SUM(CASE WHEN paid = 1 THEN price ELSE 0 END), 0) AS paid FROM lead_sales WHERE sent_at >= ?",
      [monthStart],
    ),
    one<{ total: number }>("SELECT COALESCE(SUM(price), 0) AS total FROM lead_sales WHERE paid = 0"),
    all<{ src: string; campaign: string; n: number }>(
      `SELECT COALESCE(NULLIF(json_extract(source, '$.utm_source'), ''), CASE WHEN json_extract(source, '$.gclid') IS NOT NULL THEN 'google (gclid)' ELSE 'doğrudan / organik' END) AS src,
              COALESCE(json_extract(source, '$.utm_campaign'), '') AS campaign,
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
    monthSalesPaid: Number(monthSales?.paid ?? 0),
    unpaidTotal: Number(unpaid?.total ?? 0),
    sources: sources.map((s) => ({ src: String(s.src), campaign: String(s.campaign), n: Number(s.n) })),
  };
}

/* ---------- Metin özetleri (bildirim / WhatsApp) ---------- */

export function leadSummaryText(lead: Lead, opts: { includeContact: boolean; adminUrl?: boolean } = { includeContact: true }) {
  const lines: string[] = [];
  lines.push(`${site.name} · ${CATEGORIES[lead.category].label} talebi (${lead.code})`);
  lines.push(`Konum: ${lead.city}${lead.district ? " / " + lead.district : ""}`);
  if (lead.timeline) lines.push(`Zaman: ${optionLabel(ZAMAN_SECENEKLERI, lead.timeline)}`);
  if (lead.budget) lines.push(`Bütçe: ${optionLabel(BUTCE_SECENEKLERI, lead.budget)}`);
  for (const f of DETAIL_FIELDS[lead.category]) {
    const v = formatDetailValue(f, lead.details[f.key]);
    if (v) lines.push(f.multiline ? `${f.label}:\n${v}` : `${f.label}: ${v}`);
  }
  if (lead.description) lines.push(`Açıklama: ${lead.description}`);
  if (opts.includeContact) {
    lines.push("");
    lines.push(`Firma: ${lead.company || "-"}`);
    lines.push(`Yetkili: ${lead.name}`);
    lines.push(`Telefon: ${formatPhone(lead.phone)}`);
    if (lead.email) lines.push(`E-posta: ${lead.email}`);
  } else {
    lines.push("");
    lines.push("İletişim bilgileri onayınızdan sonra paylaşılacaktır.");
  }
  lines.push(`Tarih: ${formatDate(lead.created_at)}`);
  if (opts.adminUrl) lines.push(`${site.url}/admin/talepler/${lead.id}`);
  return lines.join("\n");
}
