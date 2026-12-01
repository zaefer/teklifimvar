import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LogoMark, Wordmark } from "@/components/site-chrome";
import { PrintButton } from "@/components/admin/print-button";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES } from "@/lib/catalog";
import { formatDate, formatDay, formatMoney, formatPhone, isMonthKey, leadCode, monthKey, monthRange, todayKey } from "@/lib/format";
import { supplierPerformance } from "@/lib/leads";
import { getStatement } from "@/lib/statement";
import { billing, site } from "@/config/site";

export const metadata: Metadata = { title: "Ekstre", robots: { index: false } };

export default async function StatementPrintPage({ params, searchParams }: PageProps<"/admin/ekstre/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  const sp = await searchParams;
  const month = isMonthKey(sp.ay) ? sp.ay : monthKey();
  const st = Number.isInteger(id) ? await getStatement(id, month) : null;
  if (!st) notFound();
  const b = billing();
  const s = st.supplier;
  const perf = await supplierPerformance(s.id, monthRange(month));

  return (
    <main className="min-h-screen bg-slate-100 py-8 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-[210mm] justify-end px-4">
        <PrintButton />
      </div>
      <article className="mx-auto max-w-[210mm] bg-white p-10 text-[13px] text-ink-950 shadow-lg print:max-w-none print:p-0 print:shadow-none">
        <header className="flex items-start justify-between gap-6 border-b-2 border-ink-900 pb-5">
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <div>
              <p className="text-xl font-extrabold tracking-tight">
                <Wordmark />
              </p>
              <p className="text-xs text-slate-500">{site.url.replace(/^https?:\/\//, "")}</p>
            </div>
          </div>
          <div className="text-right">
            <h1 className="text-lg font-extrabold">Hizmet Ekstresi</h1>
            <p className="font-semibold">{st.label}</p>
            <p className="text-xs text-slate-500">Düzenlenme: {formatDay(todayKey())}</p>
          </div>
        </header>

        <section className="mt-6 grid grid-cols-2 gap-8">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Hizmeti veren</p>
            <p className="mt-1 font-bold">{b.legalName}</p>
            <p className="whitespace-pre-line text-slate-700">{b.address}</p>
            {(b.taxOffice || b.taxNo) && (
              <p className="text-slate-700">
                {b.taxOffice && `${b.taxOffice} V.D.`} {b.taxNo && `· ${b.taxNo}`}
              </p>
            )}
            <p className="text-slate-700">{site.email}</p>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">Firma</p>
            <p className="mt-1 font-bold">{s.legal_name || s.name}</p>
            {s.billing_address && <p className="whitespace-pre-line text-slate-700">{s.billing_address}</p>}
            {(s.tax_office || s.tax_no) && (
              <p className="text-slate-700">
                {s.tax_office && `${s.tax_office} V.D.`} {s.tax_no && `· ${s.tax_no}`}
              </p>
            )}
            {s.contact_name && <p className="text-slate-700">{s.contact_name}{s.phone ? ` · ${formatPhone(s.phone)}` : ""}</p>}
          </div>
        </section>

        <table className="mt-8 w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-300 text-left text-[11px] tracking-wider text-slate-500 uppercase">
              <th className="py-2 pr-2 font-bold">Tarih</th>
              <th className="py-2 pr-2 font-bold">Talep no</th>
              <th className="py-2 pr-2 font-bold">Kategori</th>
              <th className="py-2 pr-2 font-bold">Konum</th>
              <th className="py-2 text-right font-bold">Tutar</th>
            </tr>
          </thead>
          <tbody>
            {st.fee && (
              <tr className="border-b border-slate-100">
                <td className="py-2 pr-2">{st.label}</td>
                <td className="py-2 pr-2 text-xs">—</td>
                <td className="py-2 pr-2" colSpan={2}>
                  Aylık üyelik ücreti
                </td>
                <td className="py-2 text-right tabular-nums">
                  {st.fee.status === "iptal" ? (
                    <span className="text-slate-400">{st.fee.waived ? "Alınmadı (talep yok)" : "Ücretsiz"}</span>
                  ) : (
                    formatMoney(st.fee.amount)
                  )}
                </td>
              </tr>
            )}
            {st.sales.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-500">
                  Bu dönemde iletilen talep yok.
                </td>
              </tr>
            )}
            {st.sales.map((x) => (
              <tr key={x.id} className="border-b border-slate-100">
                <td className="py-2 pr-2">{formatDate(x.sent_at, false)}</td>
                <td className="py-2 pr-2 font-mono text-xs">{leadCode(x.lead_id)}</td>
                <td className="py-2 pr-2">{CATEGORIES[x.lead_category]?.label}</td>
                <td className="py-2 pr-2">{x.lead_city}</td>
                <td className="py-2 text-right tabular-nums">
                  {x.status === "iptal" ? <span className="text-slate-400">Ücretsiz (geçersiz)</span> : formatMoney(x.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 ml-auto w-64 space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-600">Ara toplam</span>
            <span className="tabular-nums">{formatMoney(st.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">KDV (%{st.vatRate})</span>
            <span className="tabular-nums">{formatMoney(st.vat)}</span>
          </div>
          <div className="flex justify-between border-t-2 border-ink-900 pt-1.5 text-base font-extrabold">
            <span>Genel toplam</span>
            <span className="tabular-nums">{formatMoney(st.total)}</span>
          </div>
        </div>

        {perf.forwarded > 0 && (
          <section className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-4 print:bg-white">
            <h2 className="text-sm font-bold">Bu ay size ilettiğimiz talepler</h2>
            <p className="mt-1 text-slate-700">
              {perf.forwarded} talep iletildi
              {perf.answered > 0
                ? `. Cevap veren ${perf.answered} müşteriden ${perf.quoted} tanesi teklif aldığını belirtti${perf.won ? `; ${perf.won} tanesi işi size verdi` : ""}.`
                : "."}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Müşteri cevapları, iletimden 7 gün sonra müşteriye sorulan kısa bir anketten gelir; cevap vermeyen müşteriler dahil değildir.
            </p>
          </section>
        )}

        <footer className="mt-10 space-y-1 border-t border-slate-200 pt-4 text-xs text-slate-600">
          <p>
            Ödeme vadesi: fatura tarihinden itibaren {s.payment_days} gün.
            {b.iban && (
              <>
                {" "}
                Ödeme için IBAN: <strong className="text-ink-900">{b.iban}</strong> ({b.legalName})
              </>
            )}
          </p>
          <p>Bu belge bilgi amaçlıdır; resmî fatura ayrıca düzenlenir. Geçersiz bildirilen talepler ücretlendirilmez.</p>
        </footer>
      </article>
    </main>
  );
}
