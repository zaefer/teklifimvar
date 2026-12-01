import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CategoryBadge, PageTitle, StatusBadge } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES, CATEGORY_KEYS } from "@/lib/catalog";
import { formatDate, formatMoney, monthStartIso } from "@/lib/format";
import { getStats, listLeads, listSuppliers } from "@/lib/leads";
import { feeBalances } from "@/lib/fees";
import { aiReviewEnabled } from "@/lib/ai-review";
import { smtpConfigured } from "@/lib/notify";
import { envValue } from "@/config/env-value";

export default async function AdminHome() {
  await requireAdmin();
  const monthStart = monthStartIso();
  const [stats, recent, suppliers] = await Promise.all([getStats(monthStart), listLeads({ limit: 8 }), listSuppliers()]);
  const fees = [...(await feeBalances(suppliers)).values()].reduce(
    (a, f) => ({ toInvoice: a.toInvoice + f.toInvoice, receivable: a.receivable + f.receivable, thisMonth: a.thisMonth + f.thisMonth }),
    { toInvoice: 0, receivable: 0, thisMonth: 0 },
  );
  const toInvoice = stats.toInvoiceTotal + fees.toInvoice;
  const receivable = stats.receivableTotal + fees.receivable;
  const monthName = new Intl.DateTimeFormat("tr-TR", { month: "long", timeZone: "Europe/Istanbul" }).format(new Date());

  const tiles = [
    {
      label: `${monthName} ayında gelen talep`,
      value: String(stats.monthLeads),
      sub: CATEGORY_KEYS.map((k) => `${CATEGORIES[k].short}: ${stats.byCategory[k] ?? 0}`).join(" · "),
    },
    { label: "İletilmeyi bekleyen", value: String(stats.newCount), sub: "Durumu “Yeni” olan talepler", href: "/admin/talepler?durum=yeni", highlight: stats.newCount > 0 },
    {
      label: `${monthName} geliri`,
      value: formatMoney(stats.monthSalesTotal + fees.thisMonth),
      sub: `Talepler ${formatMoney(stats.monthSalesTotal)} (${stats.monthSalesCount}) · üyelik ${formatMoney(fees.thisMonth)} · KDV hariç`,
    },
    {
      label: "Açık bakiye",
      value: formatMoney(toInvoice + receivable),
      sub: `Faturalanacak ${formatMoney(toInvoice)} · tahsil edilecek ${formatMoney(receivable)}`,
      href: "/admin/firmalar",
    },
  ];

  const automation = [
    { label: "Yapay zekâ kontrolü", on: aiReviewEnabled(), off: "ANTHROPIC_API_KEY girilmemiş" },
    { label: "E-posta (SMTP)", on: smtpConfigured(), off: "SMTP ayarları girilmemiş" },
    { label: "Otomatik iletim", on: envValue(process.env.AUTO_FORWARD) === "1", off: "AUTO_FORWARD=1 değil" },
  ];
  const autoSuppliers = suppliers.filter((s) => s.active && s.auto_forward && s.email).length;

  return (
    <>
      <PageTitle sub="Taleplerin ve gelirin kısa özeti">Özet</PageTitle>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => {
          const body = (
            <>
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">{t.label}</p>
              <p className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 tabular-nums">{t.value}</p>
              <p className="mt-1 text-xs text-slate-500">{t.sub}</p>
            </>
          );
          const cls = `block rounded-xl border bg-white p-5 shadow-sm ${t.highlight ? "border-brand-300 ring-2 ring-brand-200" : "border-slate-200"}`;
          return t.href ? (
            <Link key={t.label} href={t.href} className={`${cls} hover:border-slate-300`}>
              {body}
            </Link>
          ) : (
            <div key={t.label} className={cls}>
              {body}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm shadow-sm">
        <span className="font-semibold text-ink-900">Otomasyon</span>
        {automation.map((a) => (
          <span key={a.label} className="flex items-center gap-1.5" title={a.on ? "Açık" : a.off}>
            <span className={`h-2 w-2 rounded-full ${a.on ? "bg-emerald-500" : "bg-slate-300"}`} aria-hidden />
            <span className={a.on ? "text-ink-900" : "text-slate-500"}>
              {a.label}: {a.on ? "açık" : "kapalı"}
            </span>
          </span>
        ))}
        <span className="text-slate-500">· {autoSuppliers} firmada otomatik iletim seçili</span>
        <a
          href="/admin/yedek"
          className="ml-auto rounded-md px-2.5 py-1 text-xs font-semibold text-ink-900 ring-1 ring-slate-300 hover:bg-slate-50"
          title="Talepler, firmalar, ücretler ve faturalar (yüklenen dosyalar hariç)"
        >
          Veritabanı yedeğini indir
        </a>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card
          title="Son talepler"
          actions={
            <Link href="/admin/talepler" className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-ink-900">
              Tümü <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          }
          className="overflow-hidden [&>div]:p-0"
        >
          {recent.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">Henüz talep yok. Siteden test talebi göndererek deneyebilirsiniz.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recent.map((l) => (
                <li key={l.id}>
                  <Link href={`/admin/talepler/${l.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50">
                    <CategoryBadge category={l.category} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-900">{l.company || l.name}</p>
                      <p className="text-xs text-slate-500">
                        {l.code} · {l.city} · {formatDate(l.created_at)}
                      </p>
                    </div>
                    <StatusBadge status={l.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title={`Talepler nereden geldi? (${monthName})`}>
          {stats.sources.length === 0 ? (
            <p className="text-sm text-slate-500">Bu ay henüz talep yok.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500">
                  <th className="pb-2 font-semibold">Kaynak / kampanya</th>
                  <th className="pb-2 text-right font-semibold">Talep</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stats.sources.map((s) => (
                  <tr key={s.src + s.campaign}>
                    <td className="py-2">
                      <span className="font-medium text-ink-900">{s.src}</span>
                      {s.campaign && <span className="block text-xs text-slate-500">{s.campaign}</span>}
                    </td>
                    <td className="py-2 text-right font-semibold tabular-nums">{s.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Reklam bağlantılarınıza <code className="rounded bg-slate-100 px-1">utm_source</code> ve{" "}
            <code className="rounded bg-slate-100 px-1">utm_campaign</code> ekleyin; Google Ads otomatik etiketleme açıksa “google
            (gclid)” olarak görünür.
          </p>
        </Card>
      </div>
    </>
  );
}
