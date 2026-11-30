import "server-only";
import { billing, site } from "@/config/site";
import { CATEGORIES } from "./catalog";
import { formatDate, formatMoney, leadCode, monthLabel, monthRange } from "./format";
import { getSupplier, listSalesForSupplier, type SupplierSale } from "./leads";
import { getMonthFee } from "./fees";

/** Bir firmanın aylık ekstresi: iletimler ve KDV'li toplamlar. */
export async function getStatement(supplierId: number, month: string) {
  const supplier = await getSupplier(supplierId);
  if (!supplier) return null;
  const sales = await listSalesForSupplier(supplierId, monthRange(month));
  const billable = sales.filter((s) => s.status !== "iptal");
  const fee = await getMonthFee(supplier, month, billable.length);
  const feeCharged = fee && fee.status !== "iptal" ? fee.amount : 0;
  const b = billing();
  const leadsTotal = billable.reduce((a, s) => a + s.price, 0);
  const subtotal = leadsTotal + feeCharged;
  const vat = Math.round((subtotal * b.vatRate) / 100);
  return {
    supplier,
    sales,
    fee,
    feeCharged,
    leadsTotal,
    month,
    label: monthLabel(month),
    counts: {
      billable: billable.length,
      toInvoice: sales.filter((s) => s.status === "iletildi").length + (fee?.status === "iletildi" ? 1 : 0),
      invoiced: sales.filter((s) => s.status === "faturalandi").length + (fee?.status === "faturalandi" ? 1 : 0),
      paid: sales.filter((s) => s.status === "odendi").length + (fee?.status === "odendi" ? 1 : 0),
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
    `${st.label} ekstresi`,
    "",
    ...(st.fee
      ? [st.fee.status === "iptal" ? `Aylık üyelik ücreti · ${st.fee.waived ? "bu ay talep iletilmediği için alınmadı" : "ücretsiz"}` : `Aylık üyelik ücreti · ${formatMoney(st.fee.amount)}`]
      : []),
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
