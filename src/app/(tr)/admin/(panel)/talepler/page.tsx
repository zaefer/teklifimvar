import type { Metadata } from "next";
import Link from "next/link";
import { Paperclip, Plus, Search } from "lucide-react";
import { CategoryBadge, PageTitle, StatusBadge, inputCls } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES, CATEGORY_KEYS, CHANNELS, LEAD_STATUSES, LEAD_STATUS_KEYS, isCategory, isLeadStatus } from "@/lib/catalog";
import { formatDate, formatPhone } from "@/lib/format";
import { countLeadsByStatus, listLeads } from "@/lib/leads";

export const metadata: Metadata = { title: "Talepler" };

export default async function LeadsPage({ searchParams }: PageProps<"/admin/talepler">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = typeof sp.durum === "string" && isLeadStatus(sp.durum) ? sp.durum : "";
  const category = typeof sp.kategori === "string" && isCategory(sp.kategori) ? sp.kategori : "";
  const q = typeof sp.q === "string" ? sp.q.slice(0, 100) : "";
  const [leads, counts] = await Promise.all([listLeads({ status, category, q }), countLeadsByStatus()]);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const href = (over: Record<string, string>) => {
    const p = new URLSearchParams({ ...(status && { durum: status }), ...(category && { kategori: category }), ...(q && { q }), ...over });
    for (const [k, v] of [...p.entries()]) if (!v) p.delete(k);
    const s = p.toString();
    return `/admin/talepler${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <PageTitle
        sub="Gelen talepleri arayın, doğrulayın ve firmalara iletin"
        actions={
          <Link href="/admin/talepler/yeni" className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-2 text-sm font-bold text-ink-950 hover:bg-brand-400">
            <Plus className="h-4 w-4" aria-hidden /> Elle talep ekle
          </Link>
        }
      >
        Talepler
      </PageTitle>

      <div className="-mx-4 mb-4 overflow-x-auto px-4">
        <div className="flex w-max gap-1.5">
          <FilterChip href={href({ durum: "" })} active={!status} label="Tümü" count={total} />
          {LEAD_STATUS_KEYS.map((k) => (
            <FilterChip key={k} href={href({ durum: k })} active={status === k} label={LEAD_STATUSES[k].label} count={counts[k] ?? 0} />
          ))}
        </div>
      </div>

      <form className="mb-5 flex flex-wrap gap-2" action="/admin/talepler">
        {status && <input type="hidden" name="durum" value={status} />}
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input name="q" defaultValue={q} placeholder="Ad, firma, telefon, il veya talep no…" className={`${inputCls} pl-9`} />
        </div>
        <select name="kategori" defaultValue={category} className={`${inputCls} w-auto`}>
          <option value="">Tüm kategoriler</option>
          {CATEGORY_KEYS.map((k) => (
            <option key={k} value={k}>
              {CATEGORIES[k].label}
            </option>
          ))}
        </select>
        <button className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white hover:bg-ink-800">Ara</button>
      </form>

      {leads.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          Bu filtreye uyan talep yok.
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead className="hidden bg-slate-50 text-left text-xs text-slate-500 md:table-header-group">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Talep</th>
                <th className="px-4 py-2.5 font-semibold">Müşteri</th>
                <th className="px-4 py-2.5 font-semibold">Konum</th>
                <th className="px-4 py-2.5 font-semibold">Tarih</th>
                <th className="px-4 py-2.5 font-semibold">İletilen</th>
                <th className="px-4 py-2.5 font-semibold">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map((l) => (
                <tr key={l.id} className="relative block hover:bg-slate-50 md:table-row">
                  <td className="block px-4 pt-3 md:table-cell md:py-3">
                    <Link href={`/admin/talepler/${l.id}`} className="flex items-center gap-2 font-mono text-xs font-bold text-ink-900 after:absolute after:inset-0">
                      <CategoryBadge category={l.category} /> {l.code}
                      {l.lang === "en" && <span className="rounded bg-sky-100 px-1.5 py-0.5 font-sans text-[10px] font-bold text-sky-800">EN</span>}
                      {l.channel !== "form" && (
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-slate-500">{CHANNELS[l.channel]}</span>
                      )}
                    </Link>
                  </td>
                  <td className="block px-4 pt-1 md:table-cell md:py-3">
                    <span className="font-semibold text-ink-900">{l.company || l.name}</span>
                    <span className="block text-xs text-slate-500">
                      {l.company ? `${l.name} · ` : ""}
                      {formatPhone(l.phone)}
                    </span>
                  </td>
                  <td className="inline-block px-4 pt-1 text-slate-600 md:table-cell md:py-3">{l.city}</td>
                  <td className="inline-block px-0 pt-1 text-xs text-slate-500 md:table-cell md:px-4 md:py-3 md:text-sm">{formatDate(l.created_at)}</td>
                  <td className="hidden px-4 py-3 text-slate-600 md:table-cell">
                    {l.sale_count > 0 ? `${l.sale_count} firma` : "—"}
                  </td>
                  <td className="block px-4 pt-2 pb-3 md:table-cell md:py-3">
                    <StatusBadge status={l.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 flex items-center gap-1 text-xs text-slate-400">
        <Paperclip className="h-3 w-3" aria-hidden /> En yeni 200 talep gösterilir; eskileri bulmak için aramayı kullanın.
      </p>
    </>
  );
}

function FilterChip({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold whitespace-nowrap ${
        active ? "bg-ink-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
      }`}
    >
      {label}
      <span className={`text-xs ${active ? "text-slate-300" : "text-slate-400"}`}>{count}</span>
    </Link>
  );
}
