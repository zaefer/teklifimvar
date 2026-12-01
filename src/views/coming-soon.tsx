import { CircleCheck, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/config/site";
import { EmailText, Imprint, LogoMark, Wordmark } from "@/components/site-chrome";
import { displayPhoneHref } from "@/lib/format";
import { getDict } from "@/i18n";

/** Site açılana kadar ziyaretçilerin gördüğü "Çok yakında" ekranı. */
export function ComingSoonView() {
  const t = getDict("tr");
  const promises = ["Ücretsiz ve bağlayıcı değil", `En fazla ${site.maxSuppliersPerLead} anlaşmalı firma`, "24 saat içinde firmalara iletilir"];
  return (
    <div className="bg-hero relative flex min-h-dvh flex-1 flex-col overflow-hidden text-white">
      <header className="mx-auto w-full max-w-6xl px-4 pt-7 sm:pt-9">
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-9 w-9" />
          <span className="text-xl font-extrabold tracking-tight">
            <Wordmark accent="text-brand-400" />
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-14 text-center sm:py-20">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-200 ring-1 ring-white/15">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
          </span>
          Depo rafı · Otomasyon · Elektrik
        </p>

        <h1 className="mt-7 text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">
          Çok yakında
          <br />
          <span className="bg-linear-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">sizlerle.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200">
          Depo rafı, endüstriyel otomasyon ve elektrik ihtiyacınızı bir kez anlatın; anlaşmalı firmalardan karşılaştırmalı teklif alın. Son
          hazırlıkları yapıyoruz.
        </p>

        <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-200">
          {promises.map((c) => (
            <li key={c} className="flex items-center gap-1.5">
              <CircleCheck className="h-4 w-4 text-brand-400" aria-hidden /> {c}
            </li>
          ))}
        </ul>

        <div className="mt-11 w-full max-w-md rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur">
          <h2 className="text-lg font-bold">Teklife şimdiden mi ihtiyacınız var?</h2>
          <p className="mt-1.5 text-sm text-ink-200">Bize yazın; ihtiyacınızı dinleyip uygun firmalarla buluşturalım.</p>
          <div className="mt-5 flex flex-col gap-2.5">
            {site.whatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.whatsapp.text)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 font-bold text-white transition hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp&apos;tan yazın
              </a>
            )}
            <div className="flex flex-col gap-2.5">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold wrap-anywhere text-white ring-1 ring-white/15 transition hover:bg-white/15"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden /> <span><EmailText email={site.email} /></span>
              </a>
              {site.phone && (
                <a
                  href={displayPhoneHref(site.phone)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold whitespace-nowrap text-white ring-1 ring-white/15 transition hover:bg-white/15"
                >
                  <Phone className="h-4 w-4" aria-hidden /> {site.phone}
                </a>
              )}
            </div>
          </div>
        </div>

        <p lang="en" className="mt-10 text-sm text-ink-300">
          Coming soon: compare quotes for warehouse racking and industrial automation in Türkiye.
        </p>
      </main>

      <footer className="mx-auto w-full max-w-6xl border-t border-white/10 px-4 py-6 text-xs leading-relaxed text-ink-300">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <div className="mt-1">
          <Imprint lang="tr" />
        </div>
      </footer>
    </div>
  );
}
