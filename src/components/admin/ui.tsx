import { CATEGORIES, LEAD_STATUSES, type CategoryKey, type LeadStatus } from "@/lib/catalog";

export function StatusBadge({ status }: { status: LeadStatus }) {
  const s = LEAD_STATUSES[status] ?? LEAD_STATUSES.yeni;
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${s.className}`}>{s.label}</span>;
}

export function CategoryBadge({ category }: { category: CategoryKey }) {
  const c = CATEGORIES[category];
  const tone = category === "raf" ? "bg-ink-900 text-brand-300" : category === "otomasyon" ? "bg-indigo-600 text-white" : "bg-emerald-600 text-white";
  return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold ${tone}`}>{c?.short ?? category}</span>;
}

export function Card({ title, actions, children, className = "" }: { title?: React.ReactNode; actions?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {(title || actions) && (
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3.5">
          {title && <h2 className="text-sm font-bold text-ink-900">{title}</h2>}
          {actions}
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function PageTitle({ children, sub, actions }: { children: React.ReactNode; sub?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">{children}</h1>
        {sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}
      </div>
      {actions}
    </div>
  );
}

export const inputCls =
  "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink-900 shadow-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40 focus:outline-none";
export const btnPrimary = "inline-flex items-center justify-center gap-1.5 rounded-lg bg-ink-900 px-3.5 py-2 text-sm font-semibold text-white hover:bg-ink-800 disabled:opacity-60";
export const btnSecondary = "inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50";
export const btnDanger = "inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50";
