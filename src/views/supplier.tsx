import Link from "next/link";
import { BadgeCheck, CircleCheck, Filter, MapPin } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ApplicationForm } from "@/components/forms/application-form";
import { getDict, pageAlternates, pagePath, type Lang } from "@/i18n";

const pointIcons = [BadgeCheck, MapPin, Filter];

export function SupplierView({ lang }: { lang: Lang }) {
  const t = getDict(lang).supplier;
  return (
    <PublicShell lang={lang} alternates={pageAlternates("firmaOl")}>
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:pt-14">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-brand-200 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> {t.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-[2.1rem] leading-[1.1] font-extrabold tracking-tight sm:text-5xl">
            {t.titleA} <span className="text-brand-400">{t.titleB}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">{t.sub}</p>
        </div>
      </section>
      <div className="mx-auto -mt-16 grid max-w-6xl gap-8 px-4 pb-20 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-ink-900/5 sm:p-8">
          <ApplicationForm />
        </div>
        <aside className="space-y-4 lg:pt-20">
          <div className="rounded-2xl bg-ink-950 p-6 text-white">
            <h2 className="font-extrabold">{t.howTitle}</h2>
            <ol className="mt-4 space-y-4">
              {t.how.map((x, i) => (
                <li key={x.t} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-extrabold text-ink-950">{i + 1}</span>
                  <span>
                    <span className="block font-bold">{x.t}</span>
                    <span className="block text-sm text-ink-200">{x.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {t.points.map((p, i) => {
            const Icon = pointIcons[i] ?? BadgeCheck;
            return (
              <div key={p.t} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5">
                <Icon className="h-6 w-6 shrink-0 text-brand-600" aria-hidden />
                <div>
                  <h2 className="font-bold text-ink-900">{p.t}</h2>
                  <p className="mt-1 text-sm text-slate-600">{p.d}</p>
                </div>
              </div>
            );
          })}
        </aside>
      </div>
    </PublicShell>
  );
}

export function SupplierThanksView({ lang }: { lang: Lang }) {
  const t = getDict(lang).supplier;
  return (
    <PublicShell lang={lang} alternates={pageAlternates("firmaOlThanks")}>
      <section className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-ink-900/5 sm:p-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CircleCheck className="h-9 w-9 text-emerald-600" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-ink-900">{t.thanksTitle}</h1>
          <p className="mt-3 text-slate-600">{t.thanksText}</p>
          <Link href={pagePath(lang, "home")} className="mt-8 inline-flex rounded-xl border border-slate-300 px-5 py-3 font-semibold text-ink-800 hover:bg-slate-50">
            {t.backHome}
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
