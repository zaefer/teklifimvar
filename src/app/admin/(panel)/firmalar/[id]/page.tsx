import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Phone } from "lucide-react";
import { Card, CategoryBadge, btnSecondary } from "@/components/admin/ui";
import { SupplierForm } from "@/components/admin/supplier-form";
import { CopyButton } from "@/components/admin/client-bits";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES } from "@/lib/catalog";
import { formatDate, formatMoney, formatPhone, leadCode, whatsappLink } from "@/lib/format";
import { getSupplier, listSalesForSupplier } from "@/lib/leads";
import { toggleSalePaidAction } from "@/app/admin/actions";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Firma" };

export default async function SupplierDetailPage({ params }: PageProps<"/admin/firmalar/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const supplier = await getSupplier(id);
  if (!supplier) notFound();
  const sales = await listSalesForSupplier(id);
  const unpaid = sales.filter((s) => !s.paid);
  const unpaidTotal = unpaid.reduce((a, s) => a + s.price, 0);
  const billed = sales.reduce((a, s) => a + s.price, 0);

  const statement = [
    `${site.name} · ${supplier.name} talep ekstresi`,
    "",
    ...unpaid.map((s) => `${formatDate(s.sent_at, false)} · ${leadCode(s.lead_id)} · ${CATEGORIES[s.lead_category]?.label} (${s.lead_city}) · ${formatMoney(s.price)}`),
    "",
    `Toplam ödenmemiş: ${formatMoney(unpaidTotal)}`,
  ].join("\n");

  return (
    <>
      <Link href="/admin/firmalar" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Firmalar
      </Link>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{supplier.name}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {sales.length} talep iletildi · toplam {formatMoney(billed)} ·{" "}
            <span className={unpaidTotal > 0 ? "font-bold text-rose-600" : "text-emerald-700"}>ödenmemiş {formatMoney(unpaidTotal)}</span>
          </p>
        </div>
        {supplier.phone && (
          <div className="flex gap-2">
            <a href={`tel:+90${supplier.phone}`} className={btnSecondary}>
              <Phone className="h-4 w-4" aria-hidden /> {formatPhone(supplier.phone)}
            </a>
            <a href={whatsappLink(supplier.phone)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-semibold text-white">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card
          title="İletilen talepler"
          actions={unpaid.length > 0 ? <CopyButton text={statement} label="Ekstreyi kopyala" /> : null}
          className="overflow-hidden [&>div]:p-0"
        >
          {sales.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">Bu firmaya henüz talep iletilmedi.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {sales.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                  <CategoryBadge category={s.lead_category} />
                  <div className="min-w-0 flex-1">
                    <Link href={`/admin/talepler/${s.lead_id}`} className="text-sm font-semibold text-slate-900 hover:underline">
                      {leadCode(s.lead_id)} · {s.lead_company || s.lead_name}
                    </Link>
                    <p className="text-xs text-slate-500">
                      {s.lead_city} · {formatDate(s.sent_at)}
                      {s.note ? ` · ${s.note}` : ""}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">{formatMoney(s.price)}</span>
                  <form action={toggleSalePaidAction}>
                    <input type="hidden" name="id" value={s.id} />
                    <input type="hidden" name="paid" value={s.paid ? "0" : "1"} />
                    <button
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${
                        s.paid ? "bg-emerald-100 text-emerald-800 ring-emerald-300" : "bg-rose-50 text-rose-700 ring-rose-200"
                      }`}
                      title="Değiştirmek için tıklayın"
                    >
                      {s.paid ? "Ödendi" : "Ödenmedi"}
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Firma bilgileri">
          <SupplierForm
            submitLabel="Kaydet"
            values={{ ...supplier, phone: supplier.phone ? formatPhone(supplier.phone) : "" }}
          />
        </Card>
      </div>
    </>
  );
}
