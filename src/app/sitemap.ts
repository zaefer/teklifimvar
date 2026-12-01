import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { topicsFor } from "@/lib/content";
import { PAGES, type Alternates } from "@/i18n";
import { PRODUCTS } from "@/lib/products";

/** Her sayfa iki dildeki karşılığıyla (hreflang) birlikte listelenir. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { alts: Alternates; priority: number }[] = [
    { alts: PAGES.home, priority: 1 },
    { alts: PAGES.raf, priority: 0.9 },
    { alts: PAGES.otomasyon, priority: 0.9 },
    ...(["raf", "otomasyon"] as const).flatMap((cat) =>
      topicsFor("tr", cat).map((p) => ({
        alts: { tr: `${PAGES[cat].tr}/${p.slug}`, en: `${PAGES[cat].en}/${p.pair}` },
        priority: 0.8,
      })),
    ),
    ...(site.supplierSignup ? [{ alts: PAGES.firmaOl, priority: 0.6 }] : []),
    { alts: PAGES.about, priority: 0.4 },
    { alts: PAGES.contact, priority: 0.4 },
    { alts: PAGES.kvkk, priority: 0.2 },
    { alts: PAGES.terms, priority: 0.2 },
    ...(site.supplierSignup ? [{ alts: PAGES.supplierTerms, priority: 0.2 }] : []),
  ];
  const abs = (p: string) => `${site.url}${p === "/" ? "" : p}`;
  // Ürünler yalnızca Türkçe (İngilizce karşılığı yok).
  const trOnly: MetadataRoute.Sitemap = ["/urunler", ...PRODUCTS.map((p) => `/urunler/${p.slug}`)].map((p) => ({
    url: abs(p),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...trOnly, ...entries.flatMap(({ alts, priority }) =>
    (["tr", "en"] as const).map((lang) => ({
      url: abs(alts[lang]),
      changeFrequency: "monthly" as const,
      priority: lang === "tr" ? priority : Math.max(priority - 0.1, 0.1),
      alternates: { languages: { "tr-TR": abs(alts.tr), en: abs(alts.en) } },
    })),
  )];
}
