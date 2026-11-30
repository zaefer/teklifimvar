import Link from "next/link";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { site } from "@/config/site";
import { CATEGORIES } from "@/lib/catalog";
import { OTOMASYON_PAGES, RAF_PAGES } from "@/lib/content";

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

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-ink-900"}`}>
        Teklifim<span className={light ? "text-brand-400" : "text-brand-600"}>Var</span>
        <span className="sr-only"> ana sayfa</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-7 text-[15px] font-semibold text-slate-600 md:flex">
          <Link href={CATEGORIES.raf.path} className="hover:text-ink-900">
            Depo Rafı
          </Link>
          <Link href={CATEGORIES.otomasyon.path} className="hover:text-ink-900">
            Otomasyon & Elektrik
          </Link>
          <Link href="/#nasil-calisir" className="hover:text-ink-900">
            Nasıl çalışır?
          </Link>
          <Link href="/firma-ol" className="hover:text-ink-900">
            Firmalar için
          </Link>
        </nav>
        <Link
          href="/#teklif-al"
          className="rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-extrabold text-ink-950 shadow-sm shadow-brand-500/30 hover:bg-brand-400"
        >
          Ücretsiz teklif al
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink-950 text-ink-300">
      <div className="brand-stripe h-1" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Endüstriyel ihtiyacınızı bir kez anlatın; uygun ve doğrulanmış firmalardan karşılaştırmalı teklif alın.
            Talep oluşturmak ücretsizdir ve sizi hiçbir şeye bağlamaz.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Teklif al</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[...RAF_PAGES.map((p) => ({ href: `/depo-rafi/${p.slug}`, l: p.short })), ...OTOMASYON_PAGES.map((p) => ({ href: `/otomasyon/${p.slug}`, l: p.short }))].map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="hover:text-white">
                  {x.l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Teklifim Var</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href={CATEGORIES.raf.path} className="hover:text-white">
                Depo rafı teklifi
              </Link>
            </li>
            <li>
              <Link href={CATEGORIES.otomasyon.path} className="hover:text-white">
                Otomasyon & elektrik teklifi
              </Link>
            </li>
            <li>
              <Link href="/firma-ol" className="hover:text-white">
                Tedarikçi başvurusu
              </Link>
            </li>
            <li>
              <Link href="/kvkk" className="hover:text-white">
                KVKK aydınlatma metni
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">İletişim</h3>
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
              <Mail className="h-4 w-4" aria-hidden />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs">
          © {new Date().getFullYear()} {site.name}. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}

const waText = encodeURIComponent("Merhaba, teklif almak istiyorum.");

export function WhatsAppFloat({ hideOnMobile = false }: { hideOnMobile?: boolean }) {
  if (!site.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${waText}`}
      target="_blank"
      rel="noopener"
      className={`fixed right-4 bottom-4 z-40 items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-95 ${hideOnMobile ? "hidden md:flex" : "flex"}`}
      aria-label="WhatsApp ile yazın"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

/** Telefonda ekranın altında sabit duran "teklif al" çubuğu. */
function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <Link href="/#teklif-al" className="flex flex-1 items-center justify-center rounded-xl bg-brand-500 py-3.5 text-base font-extrabold text-ink-950">
          Ücretsiz teklif al
        </Link>
        {site.whatsapp && (
          <a
            href={`https://wa.me/${site.whatsapp}?text=${waText}`}
            target="_blank"
            rel="noopener"
            className="flex w-14 items-center justify-center rounded-xl bg-[#25D366] text-white"
            aria-label="WhatsApp ile yazın"
          >
            <MessageCircle className="h-6 w-6" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}

export function PublicShell({ children, stickyCta = false }: { children: React.ReactNode; stickyCta?: boolean }) {
  return (
    <>
      <SiteHeader />
      <main className={`flex-1 ${stickyCta ? "pb-20 md:pb-0" : ""}`}>{children}</main>
      <SiteFooter />
      <WhatsAppFloat hideOnMobile={stickyCta} />
      {stickyCta && <MobileCtaBar />}
    </>
  );
}
