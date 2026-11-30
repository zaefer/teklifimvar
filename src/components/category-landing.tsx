import Link from "next/link";
import { CircleCheck, PhoneCall, Handshake, ClipboardList, ShieldCheck, Timer, Users, Lock } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { getDict, type Alternates, type Lang } from "@/i18n";

export function CategoryLanding({
  lang = "tr",
  alternates,
  eyebrow,
  title,
  subtitle,
  bullets,
  form,
  aside,
  below,
  breadcrumbs,
}: {
  lang?: Lang;
  alternates?: Alternates;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  bullets: string[];
  form: React.ReactNode;
  aside: React.ReactNode;
  below?: React.ReactNode;
  breadcrumbs?: { name: string; path: string }[];
}) {
  const t = getDict(lang);
  const afterIcons = [ClipboardList, PhoneCall, Handshake];
  const guaranteeIcons = [ShieldCheck, Users, Lock];
  return (
    <PublicShell lang={lang} alternates={alternates}>
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:pt-14">
          {breadcrumbs && breadcrumbs.length > 1 && (
            <nav aria-label={t.common.breadcrumb} className="mb-5 text-sm text-ink-300">
              <ol className="flex flex-wrap items-center gap-1.5">
                {breadcrumbs.map((b, i) => (
                  <li key={b.path} className="flex items-center gap-1.5">
                    {i > 0 && <span aria-hidden>/</span>}
                    {i < breadcrumbs.length - 1 ? (
                      <Link href={b.path} className="hover:text-white">
                        {b.name}
                      </Link>
                    ) : (
                      <span className="text-ink-100" aria-current="page">
                        {b.name}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-brand-200 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-[2.1rem] leading-[1.1] font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">{subtitle}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink-200">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-brand-400" aria-hidden /> {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="teklif-al" className="mx-auto -mt-16 grid max-w-6xl scroll-mt-20 gap-8 px-4 pb-20 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-ink-900/10 sm:p-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-ink-50 px-4 py-3">
            <p className="font-extrabold text-ink-900">{t.landing.formTitle}</p>
            <p className="flex items-center gap-1.5 text-sm font-semibold text-ink-600">
              <Timer className="h-4 w-4" aria-hidden /> {t.landing.formTime}
            </p>
          </div>
          {form}
        </div>
        <aside className="space-y-6 lg:pt-20">
          <div className="rounded-2xl bg-ink-950 p-6 text-white">
            <h2 className="font-extrabold">{t.landing.guaranteesTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-100">
              {t.landing.guarantees.map((g, i) => {
                const Icon = guaranteeIcons[i] ?? ShieldCheck;
                return (
                  <li key={g} className="flex items-center gap-2.5">
                    <Icon className="h-4.5 w-4.5 shrink-0 text-brand-400" aria-hidden /> {g}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-ink-900">{t.landing.afterTitle}</h2>
            <ol className="mt-4 space-y-4">
              {t.landing.after.map((s, i) => {
                const Icon = afterIcons[i] ?? ClipboardList;
                return (
                  <li key={s.t} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                      <Icon className="h-4.5 w-4.5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink-900">{s.t}</span>
                      <span className="block text-sm text-slate-600">{s.d}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          {aside}
        </aside>
      </div>
      {below}
    </PublicShell>
  );
}

export function AsideList({ title, items }: { title: string; items: { t: string; d: string }[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-bold text-ink-900">{title}</h2>
      <dl className="mt-4 space-y-3">
        {items.map((i) => (
          <div key={i.t}>
            <dt className="text-sm font-semibold text-ink-900">{i.t}</dt>
            {i.d && <dd className="text-sm text-slate-600">{i.d}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}
