import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import type { Faq, Section } from "@/lib/content";
import { getDict, type Lang } from "@/i18n";

/** Kategori ve alt sayfaların altındaki bilgilendirici içerik: rehber, ilgili sayfalar ve SSS. */
export function SeoContent({
  lang = "tr",
  sections,
  faqs,
  related,
  relatedTitle,
}: {
  lang?: Lang;
  sections: Section[];
  faqs: Faq[];
  related?: { href: string; label: string }[];
  relatedTitle?: string;
}) {
  const t = getDict(lang);
  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-10">
          {sections.map((s) => (
            <article key={s.h}>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-950">{s.h}</h2>
              {s.p && <p className="mt-3 text-[16px] leading-relaxed text-slate-600">{s.p}</p>}
              {s.items && (
                <ul className="mt-4 space-y-2.5">
                  {s.items.map((i) => (
                    <li key={i} className="flex gap-2.5 text-[16px] text-slate-700">
                      <CircleCheck className="mt-1 h-4 w-4 shrink-0 text-brand-500" aria-hidden /> {i}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        <div className="space-y-8">
          {related && related.length > 0 && (
            <nav aria-label={relatedTitle ?? t.common.related} className="rounded-2xl bg-ink-50 p-6">
              <h2 className="font-extrabold text-ink-950">{relatedTitle ?? t.common.related}</h2>
              <ul className="mt-3 space-y-1">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex items-center justify-between rounded-lg px-2 py-2 text-[15px] font-semibold text-ink-800 hover:bg-white">
                      {r.label}
                      <ArrowRight className="h-4 w-4 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {faqs.length > 0 && (
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink-950">{t.common.faqTitle}</h2>
              <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
                {faqs.map((f) => (
                  <details key={f.q} className="group p-4">
                    <summary className="flex cursor-pointer items-center justify-between gap-3 font-bold text-ink-950">
                      {f.q}
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-45 group-open:bg-brand-100 group-open:text-brand-700">
                        +
                      </span>
                    </summary>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
