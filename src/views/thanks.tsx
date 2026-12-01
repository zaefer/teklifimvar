import Link from "next/link";
import { CircleCheck, MessageCircle, PhoneCall } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ConversionPing } from "@/components/conversion-ping";
import { categoryLabel, isCategory } from "@/lib/catalog";
import { site } from "@/config/site";
import { getDict, pageAlternates, pagePath, type Lang } from "@/i18n";
import { joinAfter } from "./home";

export function ThanksView({ lang, k, no }: { lang: Lang; k?: unknown; no?: unknown }) {
  const t = getDict(lang).thanks;
  const cat = isCategory(k) ? k : null;
  const leadNo = typeof no === "string" && /^TV-\d{1,10}$/.test(no) ? no : "";
  const other = cat === "raf" ? "otomasyon" : "raf";
  const otherHref = cat === "urun" ? "/urunler" : pagePath(lang, other);
  const otherLabel = cat === "urun" ? "Diğer ürünlere göz atın" : t.other(categoryLabel(other, lang));
  return (
    <PublicShell lang={lang} alternates={pageAlternates("thanks")}>
      {leadNo && cat && <ConversionPing leadNo={leadNo} category={cat} />}
      <section className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-ink-900/5 sm:p-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CircleCheck className="h-9 w-9 text-emerald-600" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-ink-900">{t.title}</h1>
          {leadNo && (
            <p className="mt-3 text-slate-600">
              {t.number} <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono font-bold text-ink-900">{leadNo}</span>
            </p>
          )}
          <div className="mt-8 rounded-2xl bg-brand-50 p-5 text-left ring-1 ring-brand-200">
            <p className="flex items-start gap-3 text-[15px] text-ink-800">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
              <span>
                {t.callA} <strong>{t.callWhen}</strong>
                {joinAfter(t.callB)}
              </span>
            </p>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {site.whatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.whatsappText(leadNo))}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden /> {t.whatsapp}
              </a>
            )}
            <Link href={otherHref} className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-ink-800 hover:bg-slate-50">
              {otherLabel}
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
