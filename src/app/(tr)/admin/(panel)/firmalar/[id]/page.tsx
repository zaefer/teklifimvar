import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, FileSignature, MessageCircle, Phone, Printer } from "lucide-react";
import { Card, CategoryBadge, btnSecondary, inputCls } from "@/components/admin/ui";
import { SupplierForm } from "@/components/admin/supplier-form";
import { CopyButton } from "@/components/admin/client-bits";
import { MonthActions } from "@/components/admin/month-actions";
import { FeeStatusControl, SaleStatusControl } from "@/components/admin/sale-status";
import { requireAdmin } from "@/lib/auth";
import { formatDate, formatMoney, formatPhone, isMonthKey, leadCode, monthKey, monthLabel, monthRange, recentMonths, todayKey, whatsappLink, telHref } from "@/lib/format";
import { getApplication, listApplicationFiles, listSuppliers, supplierPerformance } from "@/lib/leads";
import { pitchMessage } from "@/config/pricing";
import { ApplicationVerification } from "@/components/admin/application-verification";
import { feeBalances } from "@/lib/fees";
import { getStatement, statementText } from "@/lib/statement";

export const metadata: Metadata = { title: "Firma" };

export default async function SupplierDetailPage({ params, searchParams }: PageProps<"/admin/firmalar/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const sp = await searchParams;
  const month = isMonthKey(sp.ay) ? sp.ay : monthKey();
  const [st, totals] = await Promise.all([getStatement(id, month), listSuppliers()]);
  if (!st) notFound();
  const { supplier } = st;
  const t = totals.find((x) => x.id === id);
  const fb = (await feeBalances([supplier])).get(supplier.id);
  const application = supplier.application_id ? await getApplication(supplier.application_id) : null;
  const applicationFiles = application ? await listApplicationFiles(application.id) : [];
  const toInvoice = (t?.to_invoice ?? 0) + (fb?.toInvoice ?? 0);
  const receivable = (t?.receivable ?? 0) + (fb?.receivable ?? 0);
  const [perfAll, perfMonth] = await Promise.all([supplierPerformance(id), supplierPerformance(id, monthRange(month))]);
  const months = recentMonths(12);
  if (!months.includes(month)) months.push(month);

  return (
    <>
      <Link href="/admin/firmalar" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Firmalar
      </Link>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">{supplier.name}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {supplier.monthly_fee > 0 ? `Üyelik ${formatMoney(supplier.monthly_fee)}/ay · ` : ""}
            {t?.sale_count ?? 0} ücretli iletim · faturalanacak <strong className="text-brand-700">{formatMoney(toInvoice)}</strong> · tahsil
            edilecek <strong className="text-sky-700">{formatMoney(receivable)}</strong>
          </p>
        </div>
        {supplier.phone && (
          <div className="flex gap-2">
            <a href={telHref(supplier.phone)} className={btnSecondary}>
              <Phone className="h-4 w-4" aria-hidden /> {formatPhone(supplier.phone)}
            </a>
            <a href={whatsappLink(supplier.phone)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-semibold text-white">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <Card
            title={`Aylık ekstre · ${st.label}`}
            actions={
              <form className="flex items-center gap-2">
                <select name="ay" defaultValue={month} className={`${inputCls} w-auto py-1.5`} aria-label="Ay seçin">
                  {months.map((m) => (
                    <option key={m} value={m}>
                      {monthLabel(m)}
                    </option>
                  ))}
                </select>
                <button className={`${btnSecondary} py-1.5`}>Göster</button>
              </form>
            }
            className="overflow-hidden [&>div]:p-0"
          >
            {st.sales.length === 0 && !st.fee ? (
              <p className="p-5 text-sm text-slate-500">{st.label} ayında bu firmaya talep iletilmedi.</p>
            ) : (
              <>
                <ul className="divide-y divide-slate-100">
                  {st.fee && (
                    <li className="flex flex-wrap items-center gap-3 bg-brand-50/40 px-5 py-3">
                      <span className="inline-flex items-center gap-1 rounded-md bg-brand-500 px-2 py-0.5 text-xs font-bold text-ink-950">
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Üyelik
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-ink-900">Aylık üyelik ücreti · {st.label}</p>
                        <p className="text-xs text-slate-500">
                          {st.fee.waived ? "Bu ay talep iletilmediği için alınmaz" : st.fee.invoice_no ? `Fatura ${st.fee.invoice_no}` : "Sabit aylık ücret"}
                        </p>
                      </div>
                      <span className={`text-sm font-bold tabular-nums ${st.fee.status === "iptal" ? "text-slate-400 line-through" : "text-ink-900"}`}>
                        {formatMoney(st.fee.amount)}
                      </span>
                      {!st.fee.waived && <FeeStatusControl supplierId={supplier.id} month={month} status={st.fee.status} />}
                    </li>
                  )}
                  {st.sales.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">{st.label} ayında bu firmaya talep iletilmedi.</li>}
                  {st.sales.map((s) => (
                    <li key={s.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                      <CategoryBadge category={s.lead_category} />
                      <div className="min-w-0 flex-1">
                        <Link href={`/admin/talepler/${s.lead_id}`} className="text-sm font-semibold text-ink-900 hover:underline">
                          {leadCode(s.lead_id)} · {s.lead_company || s.lead_name}
                        </Link>
                        <p className="text-xs text-slate-500">
                          {s.lead_city} · {formatDate(s.sent_at)}
                          {s.invoice_no ? ` · Fatura ${s.invoice_no}` : ""}
                          {s.note ? ` · ${s.note}` : ""}
                        </p>
                      </div>
                      <span className={`text-sm font-bold tabular-nums ${s.status === "iptal" ? "text-slate-400 line-through" : "text-ink-900"}`}>
                        {formatMoney(s.price)}
                      </span>
                      <SaleStatusControl id={s.id} status={s.status} />
                    </li>
                  ))}
                </ul>
                <dl className="space-y-1.5 border-t border-slate-200 bg-slate-50 px-5 py-4 text-sm">
                  {st.fee && (
                    <div className="flex justify-between">
                      <dt className="text-slate-600">Üyelik</dt>
                      <dd className="tabular-nums">{formatMoney(st.feeCharged)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Talepler ({st.counts.billable} adet)</dt>
                    <dd className="tabular-nums">{formatMoney(st.leadsTotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">Ara toplam</dt>
                    <dd className="font-semibold tabular-nums">{formatMoney(st.subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600">KDV (%{st.vatRate})</dt>
                    <dd className="font-semibold tabular-nums">{formatMoney(st.vat)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base">
                    <dt className="font-bold text-ink-900">Genel toplam</dt>
                    <dd className="font-extrabold text-ink-900 tabular-nums">{formatMoney(st.total)}</dd>
                  </div>
                  {st.counts.void > 0 && <p className="pt-1 text-xs text-slate-500">{st.counts.void} talep geçersiz sayıldı, ücretlendirilmedi.</p>}
                </dl>
              </>
            )}
          </Card>

          <Card title="Firma ve anlaşma bilgileri">
            <SupplierForm submitLabel="Kaydet" values={{ ...supplier, phone: supplier.phone ? formatPhone(supplier.phone) : "" }} />
          </Card>
        </div>

        <div className="space-y-6">
          <Card title={`${st.label} işlemleri`}>
            <div className="mb-5 grid grid-cols-3 gap-2 text-center">
              {[
                { n: st.counts.toInvoice, l: "Faturalanacak", c: "text-brand-700" },
                { n: st.counts.invoiced, l: "Faturalandı", c: "text-sky-700" },
                { n: st.counts.paid, l: "Ödendi", c: "text-emerald-700" },
              ].map((x) => (
                <div key={x.l} className="rounded-lg bg-slate-50 px-2 py-2.5">
                  <p className={`text-xl font-extrabold tabular-nums ${x.c}`}>{x.n}</p>
                  <p className="text-xs text-slate-500">{x.l}</p>
                </div>
              ))}
            </div>
            <MonthActions
              supplierId={supplier.id}
              month={month}
              today={todayKey()}
              canInvoice={st.counts.toInvoice > 0}
              canPay={st.counts.toInvoice + st.counts.invoiced > 0}
            />
            <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              <Link href={`/admin/ekstre/${supplier.id}?ay=${month}`} target="_blank" className={btnSecondary}>
                <Printer className="h-4 w-4" aria-hidden /> Yazdır / PDF
              </Link>
              {(st.sales.length > 0 || st.fee) && <CopyButton text={statementText(st)} label="Metni kopyala" />}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Ekstreyi faturanın ekine koyabilir ya da WhatsApp&apos;tan gönderebilirsiniz. Vade: fatura tarihinden itibaren {supplier.payment_days} gün.
            </p>
          </Card>
          <Card title="Müşteri geri bildirimi">
            <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {[
                { n: perfAll.forwarded, l: "İletilen talep", c: "text-ink-900" },
                { n: perfAll.quoted, l: "Teklif verildi", c: "text-sky-700" },
                { n: perfAll.won, l: "İşi bu firma aldı", c: "text-emerald-700" },
                { n: perfAll.notCalled, l: "Müşteri aranmadı", c: perfAll.notCalled ? "text-rose-700" : "text-slate-400" },
              ].map((x) => (
                <div key={x.l} className="rounded-lg bg-slate-50 px-2 py-2.5">
                  <p className={`text-xl font-extrabold tabular-nums ${x.c}`}>{x.n}</p>
                  <p className="text-[11px] leading-tight text-slate-500">{x.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Tüm zamanlar · {perfAll.answered} müşteri cevap verdi. {st.label}: {perfMonth.forwarded} talep, {perfMonth.won} iş kapandı,{" "}
              {perfMonth.notCalled} müşteri aranmadığını söyledi. Cevaplar, iletimden 7 gün sonra müşteriye giden e-postadan gelir.
            </p>
            {perfAll.notCalled > 0 && (
              <p className="mt-2 rounded-lg bg-rose-50 p-2 text-xs text-rose-800 ring-1 ring-rose-200">
                Bu firmanın aramadığı müşteriler var. Anlaşmadaki arama süresini hatırlatın; tekrarlarsa otomatik iletimi kapatın.
              </p>
            )}
          </Card>

          <Card title="Anlaşma ve sunum">
            <div className="flex flex-wrap gap-2">
              <Link href={`/admin/sozlesme/${supplier.id}`} target="_blank" className={btnSecondary}>
                <FileSignature className="h-4 w-4" aria-hidden /> Anlaşmayı yazdır
              </Link>
              <CopyButton text={pitchMessage(supplier.contact_name)} label="Sunum mesajını kopyala" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Anlaşma, bu firmanın unvanı, ücretleri ve üyeliğiyle doldurulur; iki nüsha yazdırıp imzalatın. Sunum mesajı, firma sunum
              sayfasının bağlantısını içerir; WhatsApp&apos;tan yapıştırıp gönderebilirsiniz.
            </p>
          </Card>

          {application && (
            <Card title="Başvuru ve doğrulama">
              <ApplicationVerification app={application} files={applicationFiles} showChecklist={false} />
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
