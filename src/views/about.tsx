import Link from "next/link";
import { BadgeCheck, Handshake, MessageSquareHeart, ShieldCheck, Wallet } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";
import { pageAlternates, pagePath, type Lang } from "@/i18n";

const T = {
  tr: {
    eyebrow: "Hakkımızda",
    title: "Doğru firmayı bulmayı kolaylaştırıyoruz",
    lead: `${site.name}, işletmelerin depo rafı ve endüstriyel otomasyon / elektrik ihtiyaçları için uygun firmalara hızlıca ulaşmasını sağlayan bir teklif aracılık hizmetidir.`,
    whyTitle: "Neden varız?",
    why: "Bir raf ya da pano işi için satın alma sorumluları firma firma arar, aynı ölçüleri her firmaya yeniden anlatır ve farklı biçimlerdeki teklifleri karşılaştırmakta zorlanır. Biz bu işi tek forma indiriyoruz: ihtiyacınızı bir kez yazarsınız, uygun firmalar sizi arar.",
    howTitle: "Nasıl çalışıyoruz?",
    how: [
      { t: "Anlaşmalı firmalar", d: `Talepleri yalnızca tanıdığımız ve yazılı anlaşma yaptığımız firmalara iletiriz. Bir talep en fazla ${site.maxSuppliersPerLead} firmaya gider; bilgileriniz herkese dağıtılmaz.` },
      { t: "Her talep kontrol edilir", d: "Talepler firmalara gitmeden önce kontrol edilir. Böylece firmalar gerçek ihtiyaçlara odaklanır, siz de ciddiye alınırsınız." },
      { t: "Size soruyoruz", d: "Talebiniz iletildikten bir hafta sonra size nasıl gittiğini sorarız. Müşterilerini aramayan firmalara talep iletimini durdururuz." },
    ],
    moneyTitle: "Nasıl para kazanıyoruz?",
    money: "Teklif almak sizin için tamamen ücretsizdir ve sizi hiçbir şeye bağlamaz. Hizmetimizi, talep ilettiğimiz anlaşmalı firmalar öder. Bir firmayı öne çıkarmak için sizden para almayız; teklifler arasında karar her zaman sizindir.",
    whoTitle: "Kim işletiyor?",
    who: (name: string) => `${site.name}, ${name} tarafından işletilmektedir.`,
    address: "Adres",
    taxNo: "Vergi No",
    contact: "İletişim bilgileri",
    ctaRaf: "Depo rafı teklifi al",
    ctaOto: "Otomasyon teklifi al",
  },
  en: {
    eyebrow: "About us",
    title: "We make it easier to find the right supplier",
    lead: `${site.name} is a quote-matching service that helps businesses quickly reach suitable suppliers for warehouse racking and industrial automation / electrical needs in Türkiye.`,
    whyTitle: "Why we exist",
    why: "For a racking or control panel job, buyers search supplier after supplier, explain the same dimensions to each one and struggle to compare quotes in different formats. We turn this into a single form: you describe your needs once and suitable suppliers contact you.",
    howTitle: "How we work",
    how: [
      { t: "Partner suppliers", d: `We only forward requests to suppliers we know and have written agreements with. Each request goes to at most ${site.maxSuppliersPerLead} suppliers; your details are never broadcast.` },
      { t: "Every request is reviewed", d: "Requests are reviewed before they reach suppliers, so suppliers focus on genuine needs and you are taken seriously." },
      { t: "We ask you", d: "A week after your request is forwarded, we ask you how it went. We stop forwarding requests to suppliers that do not contact their customers." },
    ],
    moneyTitle: "How we make money",
    money: "Getting quotes is completely free for you and non-binding. Our service is paid for by the partner suppliers we forward requests to. We never charge you to promote a supplier; the choice between quotes is always yours.",
    whoTitle: "Who runs the service",
    who: (name: string) => `${site.name} is operated by ${name}.`,
    address: "Address",
    taxNo: "Tax ID",
    contact: "Contact details",
    ctaRaf: "Get racking quotes",
    ctaOto: "Get automation quotes",
  },
} as const;

const ICONS = [Handshake, ShieldCheck, MessageSquareHeart];

export function AboutView({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <PublicShell lang={lang} alternates={pageAlternates("about")}>
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:py-20">
          <p className="text-sm font-bold tracking-wide text-brand-300 uppercase">{t.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">{t.lead}</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-12 px-4 py-14">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.whyTitle}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{t.why}</p>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.howTitle}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {t.how.map((x, i) => {
              const Icon = ICONS[i];
              return (
                <div key={x.t} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-3 font-bold text-ink-900">{x.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{x.d}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-brand-50 p-6 ring-1 ring-brand-200">
          <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink-900">
            <Wallet className="h-5 w-5 text-brand-700" aria-hidden /> {t.moneyTitle}
          </h2>
          <p className="mt-2 leading-relaxed text-slate-700">{t.money}</p>
        </div>

        {site.legalName && (
          <div>
            <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink-900">
              <BadgeCheck className="h-5 w-5 text-emerald-600" aria-hidden /> {t.whoTitle}
            </h2>
            <p className="mt-2 text-slate-700">{t.who(site.legalName)}</p>
            <ul className="mt-2 space-y-0.5 text-sm text-slate-600">
              {site.address && (
                <li>
                  {t.address}: {site.address}
                </li>
              )}
              {site.taxNo && (
                <li>
                  {t.taxNo}: {site.taxNo}
                  {site.taxOffice ? ` (${site.taxOffice})` : ""}
                </li>
              )}
            </ul>
            <Link href={pagePath(lang, "contact")} className="mt-3 inline-block text-sm font-semibold text-ink-900 underline">
              {t.contact}
            </Link>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={pagePath(lang, "raf")} className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-6 py-3.5 font-extrabold text-ink-950 hover:bg-brand-400">
            {t.ctaRaf}
          </Link>
          <Link href={pagePath(lang, "otomasyon")} className="inline-flex items-center justify-center rounded-xl bg-ink-950 px-6 py-3.5 font-bold text-white hover:bg-ink-800">
            {t.ctaOto}
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
