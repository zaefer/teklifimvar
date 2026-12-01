import type { LandingCategory } from "@/lib/catalog";

/** Sitenin dilleri. Türkçe varsayılandır ve adreslerde önek kullanmaz; İngilizce /en altındadır. */
export const LANGS = ["tr", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "tr";

export function isLang(v: unknown): v is Lang {
  return v === "tr" || v === "en";
}

/** Sayfa anahtarı → her dildeki adresi. */
export const PAGES = {
  home: { tr: "/", en: "/en" },
  raf: { tr: "/depo-rafi", en: "/en/warehouse-racking" },
  otomasyon: { tr: "/otomasyon", en: "/en/automation" },
  firmaOl: { tr: "/firma-ol", en: "/en/suppliers" },
  firmaOlThanks: { tr: "/firma-ol/tesekkurler", en: "/en/suppliers/thank-you" },
  kvkk: { tr: "/kvkk", en: "/en/privacy" },
  terms: { tr: "/kullanim-kosullari", en: "/en/terms" },
  supplierTerms: { tr: "/firma-kosullari", en: "/en/supplier-terms" },
  thanks: { tr: "/tesekkurler", en: "/en/thank-you" },
  feedback: { tr: "/geri-bildirim", en: "/en/feedback" },
  about: { tr: "/hakkimizda", en: "/en/about" },
  contact: { tr: "/iletisim", en: "/en/contact" },
} as const;
export type PageKey = keyof typeof PAGES;

export function pagePath(lang: Lang, key: PageKey): string {
  return PAGES[key][lang];
}

export function categoryPath(lang: Lang, category: LandingCategory): string {
  return PAGES[category][lang];
}

/** Bir sayfanın iki dildeki adresi (dil seçici ve hreflang için). */
export type Alternates = Record<Lang, string>;

export function pageAlternates(key: PageKey): Alternates {
  return { ...PAGES[key] };
}

export const HTML_LANG: Record<Lang, string> = { tr: "tr", en: "en" };
export const OG_LOCALE: Record<Lang, string> = { tr: "tr_TR", en: "en_US" };
export const INTL_LOCALE: Record<Lang, string> = { tr: "tr-TR", en: "en-GB" };
