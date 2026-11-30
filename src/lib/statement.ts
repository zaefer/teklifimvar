import "server-only";
import { billing, site } from "@/config/site";
import { CATEGORIES } from "./catalog";
import { formatDate, formatMoney, leadCode, monthLabel, monthRange } from "./format";
import { getSupplier, listSalesForSupplier, type SupplierSale } from "./leads";

/** Bir firmanın aylık ekstresi: iletimler ve KDV'li toplamlar. */
export async function getStatement(supplierId: number, month: string) {
  const supplier = await getSupplier(supplierId);
  if (!supplier) return null;
  const sales = await listSalesForSupplier(supplierId, monthRange(month));
  const billable = sales.filter((s) => s.status !== "iptal");
  const b = billing();
  const subtotal = billable.reduce((a, s) => a + s.price, 0);
  const vat = Math.round((subtotal * b.vatRate) / 100);
  return {
    supplier,
    sales,
    month,
    label: monthLabel(month),
    counts: {
      billable: billable.length,
      toInvoice: sales.filter((s) => s.status === "iletildi").length,
      invoiced: sales.filter((s) => s.status === "faturalandi").length,
      paid: sales.filter((s) => s.status === "odendi").length,
      void: sales.length - billable.length,
    },
    subtotal,
    vatRate: b.vatRate,
    vat,
    total: subtotal + vat,
  };
}

export function statementText(st: NonNullable<Awaited<ReturnType<typeof getStatement>>>) {
  const lines = [
    `${site.name} · ${st.supplier.name}`,
    `${st.label} talep iletim ekstresi`,
    "",
    ...st.sales.map((s: SupplierSale) => {
      const base = `${formatDate(s.sent_at, false)} · ${leadCode(s.lead_id)} · ${CATEGORIES[s.lead_category]?.label} (${s.lead_city})`;
      return s.status === "iptal" ? `${base} · ücretsiz (geçersiz)` : `${base} · ${formatMoney(s.price)}`;
    }),
    "",
    `Ara toplam: ${formatMoney(st.subtotal)}`,
    `KDV (%${st.vatRate}): ${formatMoney(st.vat)}`,
    `Genel toplam: ${formatMoney(st.total)}`,
  ];
  const iban = billing().iban;
  if (iban) lines.push("", `Ödeme: ${iban} (${billing().legalName})`);
  return lines.join("\n");
}
