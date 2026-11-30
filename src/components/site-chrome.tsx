import Link from "next/link";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { site } from "@/config/site";
import { CATEGORIES } from "@/lib/catalog";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#fbbf24" />
      <path
        d="M8 10.5A2.5 2.5 0 0 1 10.5 8h11A2.5 2.5 0 0 1 24 10.5v7a2.5 2.5 0 0 1-2.5 2.5H15l-4.6 3.6c-.5.4-1.4.1-1.4-.6V20h0a2.5 2.5 0 0 1-1-2v-7.5Z"
        fill="#0b1220"
      />
      <path d="m12.5 14 2.4 2.4 4.6-4.8" stroke="#fbbf24" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} ana sayfa`}>
      <LogoMark />
      <span className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
        Teklifim<span className="text-amber-500">Var</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <Link href={CATEGORIES.raf.path} className="hover:text-slate-900">
            Depo Rafı
          </Link>
          <Link href={CATEGORIES.otomasyon.path} className="hover:text-slate-900">
            Otomasyon & Elektrik
          </Link>
          <Link href="/#nasil-calisir" className="hover:text-slate-900">
            Nasıl çalışır?
          </Link>
          <Link href="/firma-ol" className="hover:text-slate-900">
            Firmalar için
          </Link>
        </nav>
        <Link
          href="/#teklif-al"
          className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm ring-1 ring-amber-500/50 hover:bg-amber-300"
        >
          Ücretsiz teklif al
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#0b1220] text-slate-400">
      <div className="hazard-stripe h-1.5 opacity-80" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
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

export function WhatsAppFloat() {
  if (!site.whatsapp) return null;
  const text = encodeURIComponent("Merhaba, teklif almak istiyorum.");
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:brightness-95"
      aria-label="WhatsApp ile yazın"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
