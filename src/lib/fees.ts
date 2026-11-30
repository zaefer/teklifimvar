import "server-only";
import { all, one, run, nowIso } from "./db";
import { monthKey } from "./format";
import type { SaleStatus } from "./catalog";
import type { Supplier } from "./leads";

/**
 * Aylık üyelik ücreti.
 * Bir ay için kayıt yoksa ücret, firmanın güncel aylık ücretinden hesaplanır ("Faturalanacak").
 * Faturalandı / ödendi / ücretsiz olarak işaretlenince o ayın tutarı ve durumu kaydedilir.
 */

export type MonthFee = {
  month: string;
  amount: number;
  status: SaleStatus;
  /** Talep iletilmediği için alınmayan ay. */
  waived: boolean;
  invoice_no: string | null;
  stored: boolean;
};

type FeeRow = { supplier_id: number; month: string; amount: number; status: SaleStatus; invoice_no: string | null };

/** Üyeliğin başladığı ay: anlaşma tarihi, yoksa firmanın eklendiği ay. */
export function feeStartMonth(s: Pick<Supplier, "agreement_date" | "created_at">): string {
  if (s.agreement_date && /^\d{4}-\d{2}/.test(s.agreement_date)) return s.agreement_date.slice(0, 7);
  return monthKey(new Date(s.created_at));
}

function computeFee(s: Supplier, month: string, billableLeads: number, row: FeeRow | null): MonthFee | null {
  if (row) {
    return { month, amount: Number(row.amount), status: row.status, waived: false, invoice_no: row.invoice_no, stored: true };
  }
  if (s.monthly_fee <= 0 || month < feeStartMonth(s) || month > monthKey()) return null;
  if (s.fee_waive_if_no_leads && billableLeads === 0) {
    return { month, amount: s.monthly_fee, status: "iptal", waived: true, invoice_no: null, stored: false };
  }
  return { month, amount: s.monthly_fee, status: "iletildi", waived: false, invoice_no: null, stored: false };
}

export async function getMonthFee(s: Supplier, month: string, billableLeads: number): Promise<MonthFee | null> {
  const row = await one<FeeRow>("SELECT * FROM supplier_fees WHERE supplier_id = ? AND month = ?", [s.id, month]);
  return computeFee(s, month, billableLeads, row);
}

/** Bir ayın üyelik ücretinin durumunu kaydeder (tutar o anki ücretten alınır). */
export async function saveFeeStatus(
  s: Supplier,
  month: string,
  status: SaleStatus,
  extra: { invoiceNo?: string; invoiceDate?: string } = {},
) {
  const existing = await one<FeeRow>("SELECT * FROM supplier_fees WHERE supplier_id = ? AND month = ?", [s.id, month]);
  const amount = existing ? Number(existing.amount) : s.monthly_fee;
  await run(
    `INSERT INTO supplier_fees (supplier_id, month, amount, status, invoice_no, invoiced_at, paid_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(supplier_id, month) DO UPDATE SET
       status = excluded.status,
       invoice_no = COALESCE(excluded.invoice_no, supplier_fees.invoice_no),
       invoiced_at = COALESCE(excluded.invoiced_at, supplier_fees.invoiced_at),
       paid_at = excluded.paid_at`,
    [
      s.id, month, amount, status, extra.invoiceNo || null, extra.invoiceDate || null,
      status === "odendi" ? nowIso() : null,
    ],
  );
}

function monthsBetween(from: string, to: string): string[] {
  const out: string[] = [];
  let [y, m] = from.split("-").map(Number);
  const [ty, tm] = to.split("-").map(Number);
  while (y < ty || (y === ty && m <= tm)) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
  }
  return out;
}

/** Firma başına açık üyelik bakiyesi: faturalanacak ve tahsil edilecek tutarlar. */
export async function feeBalances(suppliers: Supplier[]): Promise<Map<number, { toInvoice: number; receivable: number; thisMonth: number }>> {
  const [rows, counts] = await Promise.all([
    all<FeeRow>("SELECT * FROM supplier_fees"),
    all<{ supplier_id: number; m: string; n: number }>(
      `SELECT supplier_id, strftime('%Y-%m', sent_at, '+3 hours') AS m, COUNT(*) AS n
       FROM lead_sales WHERE status != 'iptal' GROUP BY supplier_id, m`,
    ),
  ]);
  const rowMap = new Map(rows.map((r) => [`${r.supplier_id}:${r.month}`, r]));
  const countMap = new Map(counts.map((c) => [`${c.supplier_id}:${c.m}`, Number(c.n)]));
  const current = monthKey();
  const out = new Map<number, { toInvoice: number; receivable: number; thisMonth: number }>();
  for (const s of suppliers) {
    const acc = { toInvoice: 0, receivable: 0, thisMonth: 0 };
    const start = feeStartMonth(s);
    const storedMonths = rows.filter((r) => Number(r.supplier_id) === s.id).map((r) => r.month);
    const months = new Set([...(start <= current ? monthsBetween(start, current) : []), ...storedMonths]);
    for (const month of months) {
      const fee = computeFee(s, month, countMap.get(`${s.id}:${month}`) ?? 0, rowMap.get(`${s.id}:${month}`) ?? null);
      if (!fee || fee.status === "iptal") continue;
      if (fee.status === "iletildi") acc.toInvoice += fee.amount;
      if (fee.status === "faturalandi") acc.receivable += fee.amount;
      if (month === current) acc.thisMonth += fee.amount;
    }
    out.set(s.id, acc);
  }
  return out;
}
