import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EmailText, PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";
import { displayPhoneHref } from "@/lib/format";
import { getDict, pageAlternates, pagePath, type Lang } from "@/i18n";

const T = {
  tr: {
    title: "İletişim",
    lead: "Teklif almanın en hızlı yolu formu doldurmaktır: ihtiyacınızı bir kez yazın, uygun firmalar sizi arasın. Sorularınız için bize aşağıdaki kanallardan ulaşabilirsiniz.",
    phone: "Telefon",
    whatsapp: "WhatsApp",
    whatsappCta: "WhatsApp'tan yazın",
    email: "E-posta",
    address: "Adres",
    operator: "İşletmeci",
    ctaRaf: "Depo rafı teklifi al",
    ctaOto: "Otomasyon teklifi al",
  },
  en: {
    title: "Contact",
    lead: "The fastest way to get quotes is to fill in the form: describe your needs once and suitable suppliers will contact you. For questions, reach us through the channels below.",
    phone: "Phone",
    whatsapp: "WhatsApp",
    whatsappCta: "Message us on WhatsApp",
    email: "Email",
    address: "Address",
    operator: "Operated by",
    ctaRaf: "Get racking quotes",
    ctaOto: "Get automation quotes",
  },
} as const;

export function ContactView({ lang }: { lang: Lang }) {
  const t = T[lang];
  const waText = getDict(lang).whatsapp.text;
  const cards = [
    site.phone && { icon: Phone, label: t.phone, value: site.phone, href: displayPhoneHref(site.phone) },
    site.whatsapp && { icon: MessageCircle, label: t.whatsapp, value: t.whatsappCta, href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`, external: true },
    { icon: Mail, label: t.email, value: <EmailText email={site.email} />, href: `mailto:${site.email}` },
    site.address && { icon: MapPin, label: t.address, value: site.address },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: React.ReactNode; href?: string; external?: boolean }[];

  return (
    <PublicShell lang={lang} alternates={pageAlternates("contact")}>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink-900">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{t.lead}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {cards.map((c) => {
            const body = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <c.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">{c.label}</span>
                  <span className="mt-0.5 block font-semibold wrap-anywhere text-ink-900">{c.value}</span>
                </span>
              </>
            );
            const cls = "flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
            return c.href ? (
              <a key={c.label} href={c.href} target={c.external ? "_blank" : undefined} rel={c.external ? "noopener" : undefined} className={`${cls} hover:border-slate-300`}>
                {body}
              </a>
            ) : (
              <div key={c.label} className={cls}>
                {body}
              </div>
            );
          })}
        </div>

        {site.legalName && (
          <p className="mt-6 text-sm text-slate-600">
            {t.operator}: <strong className="text-ink-900">{site.legalName}</strong>
            {site.taxNo ? ` · ${lang === "en" ? "Tax ID" : "Vergi No"}: ${site.taxNo}` : ""}
          </p>
        )}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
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
