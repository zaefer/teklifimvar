import Link from "next/link";
import { Globe, MessageCircle, Phone, Mail } from "lucide-react";
import { site } from "@/config/site";
import { topicsFor } from "@/lib/content";
import { getDict, pagePath, type Alternates, type Lang } from "@/i18n";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#ff7a1f" />
      <path
        d="M8 10.5A2.5 2.5 0 0 1 10.5 8h11A2.5 2.5 0 0 1 24 10.5v7a2.5 2.5 0 0 1-2.5 2.5H15l-4.6 3.6c-.5.4-1.4.1-1.4-.6V20h0a2.5 2.5 0 0 1-1-2v-7.5Z"
        fill="#0d1838"
      />
      <path d="m12.5 14 2.4 2.4 4.6-4.8" stroke="#ff7a1f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** E-posta adresi; dar alanda "@" işaretinden sonra alt satıra geçer (kelime ortasından bölünmez). */
export function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

/** Ana sayfadaki bir bölüme bağlantı (TR: /#x, EN: /en#x). */
export function homeAnchor(lang: Lang, id: string) {
  const home = pagePath(lang, "home");
  return home === "/" ? `/#${id}` : `${home}#${id}`;
}

/** Marka yazısı: "Sana Teklifim Var" ("Var" vurgulu). */
export function Wordmark({ accent = "text-brand-600" }: { accent?: string }) {
  return (
    <>
      Sana Teklifim <span className={accent}>Var</span>
    </>
  );
}

export function Logo({ light = false, lang = "tr" }: { light?: boolean; lang?: Lang }) {
  return (
    <Link href={pagePath(lang, "home")} className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-lg font-extrabold tracking-tight whitespace-nowrap ${light ? "text-white" : "text-ink-900"}`}>
        <Wordmark accent={light ? "text-brand-400" : "text-brand-600"} />
        <span className="sr-only">{getDict(lang).nav.homeSr}</span>
      </span>
    </Link>
  );
}

/** TR | EN dil seçici: aynı sayfanın diğer dildeki karşılığına götürür. */
function LangSwitch({ lang, alternates }: { lang: Lang; alternates: Alternates }) {
  return (
    <div className="flex items-center rounded-lg bg-slate-100 p-0.5 text-xs font-bold" role="group" aria-label="Dil / Language">
      <Globe className="mx-1.5 h-3.5 w-3.5 text-slate-500" aria-hidden />
      {(["tr", "en"] as const).map((l) =>
        l === lang ? (
          <span key={l} className="rounded-md bg-white px-2 py-1 text-ink-900 shadow-sm" aria-current="true">
            {getDict(l).langShort}
          </span>
        ) : (
          <a key={l} href={alternates[l]} hrefLang={l} lang={l} className="rounded-md px-2 py-1 text-slate-600 hover:text-ink-900" title={getDict(l).langName}>
            {getDict(l).langShort}
          </a>
        ),
      )}
    </div>
  );
}

export function SiteHeader({ lang, alternates }: { lang: Lang; alternates: Alternates }) {
  const t = getDict(lang);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo lang={lang} />
        <nav className="hidden items-center gap-6 text-[15px] font-semibold text-slate-600 lg:flex">
          <Link href={pagePath(lang, "raf")} className="hover:text-ink-900">
            {t.nav.raf}
          </Link>
          <Link href={pagePath(lang, "otomasyon")} className="hover:text-ink-900">
            {t.nav.otomasyon}
          </Link>
          <Link href={homeAnchor(lang, "nasil-calisir")} className="hover:text-ink-900">
            {t.nav.how}
          </Link>
          {lang === "tr" && (
            <Link href="/urunler" className="hover:text-ink-900">
              Ürünler
            </Link>
          )}
          {site.supplierSignup && (
            <Link href={pagePath(lang, "firmaOl")} className="hover:text-ink-900">
              {t.nav.suppliers}
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch lang={lang} alternates={alternates} />
          <Link
            href={homeAnchor(lang, "teklif-al")}
            className="hidden rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-extrabold text-ink-950 shadow-sm shadow-brand-500/30 hover:bg-brand-400 sm:inline-flex"
          >
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const topicLinks = [
    ...topicsFor(lang, "raf").map((p) => ({ href: `${pagePath(lang, "raf")}/${p.slug}`, l: p.short })),
    ...topicsFor(lang, "otomasyon").map((p) => ({ href: `${pagePath(lang, "otomasyon")}/${p.slug}`, l: p.short })),
  ];
  return (
    <footer className="mt-auto bg-ink-950 text-ink-300">
      <div className="brand-stripe h-1" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <Logo light lang={lang} />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t.footer.about}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{t.footer.quotes}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {topicLinks.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="hover:text-white">
                  {x.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{t.footer.company}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { href: pagePath(lang, "raf"), l: t.footer.rafQuote },
              { href: pagePath(lang, "otomasyon"), l: t.footer.otoQuote },
              ...(site.supplierSignup ? [{ href: pagePath(lang, "firmaOl"), l: t.footer.supplierApply }] : []),
              ...(lang === "tr" ? [{ href: "/urunler", l: "Ürünler" }] : []),
              { href: pagePath(lang, "about"), l: t.footer.aboutLink },
              { href: pagePath(lang, "contact"), l: t.footer.contactLink },
              { href: pagePath(lang, "kvkk"), l: t.footer.privacy },
              { href: pagePath(lang, "terms"), l: t.footer.terms },
            ].map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="hover:text-white">
                  {x.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{t.footer.contact}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {site.phone && (
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
            )}
            {site.whatsapp && (
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4" aria-hidden />
                <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-white" target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
            )}
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" aria-hidden />
              <a href={`mailto:${site.email}`} className="min-w-0 wrap-anywhere hover:text-white">
                <EmailText email={site.email} />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-1.5 px-4 py-5 text-xs leading-relaxed">
          <Imprint lang={lang} />
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Künye: işletmeci bilgileri (5651 / 6563 sayılı kanunlar gereği sitede bulunur). */
export function Imprint({ lang }: { lang: Lang }) {
  const f = getDict(lang).footer;
  if (!site.legalName) return null;
  const parts = [
    site.address && `${f.address}: ${site.address}`,
    site.phone && `${f.phone}: ${site.phone}`,
    site.taxNo && `${f.taxNo}: ${site.taxNo}${site.taxOffice ? ` (${site.taxOffice} ${f.taxOffice})` : ""}`,
    site.mersis && `${f.mersis}: ${site.mersis}`,
    `${lang === "en" ? "Email" : "E-posta"}: ${site.email}`,
  ].filter(Boolean);
  return (
    <p>
      {f.operatedBy} <strong className="font-semibold text-ink-100">{site.legalName}</strong>
      {f.operatedBy2.startsWith(".") ? f.operatedBy2 : ` ${f.operatedBy2}`} {parts.join(" · ")}
    </p>
  );
}

export function WhatsAppFloat({ lang, hideOnMobile = false }: { lang: Lang; hideOnMobile?: boolean }) {
  if (!site.whatsapp) return null;
  const t = getDict(lang).whatsapp;
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.text)}`}
      target="_blank"
      rel="noopener"
      className={`fixed right-4 bottom-4 z-40 items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-95 ${hideOnMobile ? "hidden md:flex" : "flex"}`}
      aria-label={t.aria}
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">{t.label}</span>
    </a>
  );
}

/** Telefonda ekranın altında sabit duran "teklif al" çubuğu. */
function MobileCtaBar({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <Link href="#teklif-al" className="flex flex-1 items-center justify-center rounded-xl bg-brand-500 py-3.5 text-base font-extrabold text-ink-950">
          {t.nav.cta}
        </Link>
        {site.whatsapp && (
          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.whatsapp.text)}`}
            target="_blank"
            rel="noopener"
            className="flex w-14 items-center justify-center rounded-xl bg-[#25D366] text-white"
            aria-label={t.whatsapp.aria}
          >
            <MessageCircle className="h-6 w-6" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}

export function PublicShell({
  lang = "tr",
  alternates,
  children,
  stickyCta = false,
}: {
  lang?: Lang;
  alternates?: Alternates;
  children: React.ReactNode;
  stickyCta?: boolean;
}) {
  const alts = alternates ?? { tr: pagePath("tr", "home"), en: pagePath("en", "home") };
  return (
    <>
      <SiteHeader lang={lang} alternates={alts} />
      <main className={`flex-1 ${stickyCta ? "pb-20 md:pb-0" : ""}`}>{children}</main>
      <SiteFooter lang={lang} />
      <WhatsAppFloat lang={lang} hideOnMobile={stickyCta} />
      {stickyCta && <MobileCtaBar lang={lang} />}
    </>
  );
}
