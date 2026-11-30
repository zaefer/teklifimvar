import type { Metadata } from "next";
import { site } from "@/config/site";
import { OG_LOCALE, type Alternates, type Lang } from "@/i18n";

/**
 * Sayfa üst bilgileri: başlık, açıklama, kanonik adres ve iki dil arasındaki hreflang bağlantıları.
 * Başlık 49 karakterden uzunsa marka eki eklenmez (Google'da kesilmesin diye).
 */
export function seoMeta({
  lang,
  title,
  description,
  alternates,
  noindex = false,
}: {
  lang: Lang;
  title: string;
  description: string;
  alternates: Alternates;
  noindex?: boolean;
}): Metadata {
  const full = title.length + site.name.length + 3 <= 65 ? `${title} | ${site.name}` : title;
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: alternates[lang],
      languages: { "tr-TR": alternates.tr, en: alternates.en, "x-default": alternates.tr },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: OG_LOCALE[lang],
      alternateLocale: [OG_LOCALE[lang === "tr" ? "en" : "tr"]],
      title,
      description,
      url: alternates[lang],
    },
    ...(noindex ? { robots: { index: false } } : {}),
  };
}
