import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Card, PageTitle, btnSecondary } from "@/components/admin/ui";
import { SupplierForm } from "@/components/admin/supplier-form";
import { ConfirmButton } from "@/components/admin/client-bits";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES } from "@/lib/catalog";
import { formatDate, formatMoney, formatPhone, telHref } from "@/lib/format";
import { listApplicationFiles, listApplications, listSuppliers } from "@/lib/leads";
import { ApplicationVerification } from "@/components/admin/application-verification";
import { feeBalances } from "@/lib/fees";
import { archiveApplicationAction } from "@/actions/admin";

export const metadata: Metadata = { title: "Firmalar" };

export default async function SuppliersPage({ searchParams }: PageProps<"/admin/firmalar">) {
  await requireAdmin();
  const sp = await searchParams;
  const fromApp = typeof sp.basvuru === "string" ? Number(sp.basvuru) : 0;
  const [rawSuppliers, applications] = await Promise.all([listSuppliers(), listApplications("yeni")]);
  const fees = await feeBalances(rawSuppliers);
  // Talep ücretlerine aylık üyelik bakiyesi de eklenir.
  const suppliers = rawSuppliers.map((s) => ({
    ...s,
    to_invoice: s.to_invoice + (fees.get(s.id)?.toInvoice ?? 0),
    receivable: s.receivable + (fees.get(s.id)?.receivable ?? 0),
  }));
  const app = fromApp ? applications.find((a) => a.id === fromApp) : undefined;
  const appFiles = new Map(await Promise.all(applications.map(async (a) => [a.id, await listApplicationFiles(a.id)] as const)));

  return (
    <>
      <PageTitle sub="Talep ilettiğiniz tedarikçiler, ücretleri ve alacaklarınız">Firmalar</PageTitle>

      {applications.length > 0 && (
        <Card title={`Yeni firma başvuruları (${applications.length})`} className="mb-6 border-brand-300">
          <ul className="divide-y divide-slate-100">
            {applications.map((a) => (
              <li key={a.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink-900">
                      {a.company}
                      {a.lang === "en" && <span className="ml-2 rounded bg-sky-100 px-1.5 py-0.5 text-[10px] font-bold text-sky-800">EN</span>}
                    </p>
                    <p className="text-xs text-slate-500">
                      {a.contact_name} · <a href={telHref(a.phone)} className="underline">{formatPhone(a.phone)}</a>
                      {a.city ? ` · ${a.city}` : ""} · {a.categories.map((c) => CATEGORIES[c]?.short).join(", ")} · {formatDate(a.created_at)}
                    </p>
                    {a.message && <p className="mt-1 text-sm text-slate-600">{a.message}</p>}
                  </div>
                  <Link href={`/admin/firmalar?basvuru=${a.id}#yeni-firma`} className={btnSecondary}>
                    Firma olarak ekle
                  </Link>
                  <form action={archiveApplicationAction}>
                    <input type="hidden" name="id" value={a.id} />
                    <ConfirmButton message="Başvuru arşivlensin mi?" className="text-sm font-semibold text-slate-400 hover:text-slate-700">
                      Arşivle
                    </ConfirmButton>
                  </form>
                </div>
                <details className="mt-2 rounded-lg border border-slate-200 p-3" open={applications.length === 1}>
                  <summary className="cursor-pointer text-sm font-semibold text-ink-800">Kimlik bilgileri, belgeler ve onaylar</summary>
                  <div className="mt-3">
                    <ApplicationVerification app={a} files={appFiles.get(a.id) ?? []} />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card title={`Firmalar (${suppliers.length})`} className="overflow-hidden [&>div]:p-0">
          {suppliers.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">Henüz firma yok. Sağdaki formdan ilk firmanızı ekleyin (ör. Raftürk).</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {suppliers.map((s) => (
                <li key={s.id}>
                  <Link href={`/admin/firmalar/${s.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5 hover:bg-slate-50">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-ink-900">
                        {s.name}
                        {!s.active && <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-500">pasif</span>}
                      </p>
                      <p className="text-xs text-slate-500">
                        {s.monthly_fee > 0 ? `Üyelik ${formatMoney(s.monthly_fee)}/ay · ` : ""}
                        {s.categories.map((c) => `${CATEGORIES[c]?.short} ${s.prices[c] ? formatMoney(s.prices[c]) : ""}`.trim()).join(" · ") || "Kategori yok"}
                        {s.city ? ` · ${s.city}` : ""}
                      </p>
                    </div>
                    <div className="text-right text-xs">
                      <p className="text-slate-500">
                        {s.sale_count} talep · {formatMoney(s.billed)}
                      </p>
                      {s.to_invoice > 0 && <p className="font-bold text-brand-700">Faturalanacak {formatMoney(s.to_invoice)}</p>}
                      {s.receivable > 0 && <p className="font-bold text-sky-700">Tahsil edilecek {formatMoney(s.receivable)}</p>}
                      {s.to_invoice === 0 && s.receivable === 0 && <p className="text-emerald-700">Açık bakiye yok</p>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div id="yeni-firma" className="scroll-mt-20">
          <Card
            title={
              <span className="flex items-center gap-1.5">
                <Plus className="h-4 w-4" aria-hidden /> {app ? `Başvurudan ekle: ${app.company}` : "Yeni firma"}
              </span>
            }
          >
            <SupplierForm
              key={app?.id ?? "new"}
              submitLabel="Firmayı ekle"
              values={
                app
                  ? {
                      applicationId: app.id,
                      name: app.company,
                      contact_name: app.contact_name,
                      phone: formatPhone(app.phone),
                      email: app.email,
                      city: app.city,
                      categories: app.categories,
                      notes: app.message,
                      legal_name: app.legal_name,
                      tax_office: app.tax_office,
                      tax_no: app.tax_no,
                    }
                  : {}
              }
            />
          </Card>
        </div>
      </div>
    </>
  );
}
