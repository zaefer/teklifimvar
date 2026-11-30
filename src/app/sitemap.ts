import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { OTOMASYON_PAGES, RAF_PAGES } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/depo-rafi", priority: 0.9 },
    { path: "/otomasyon", priority: 0.9 },
    ...RAF_PAGES.map((p) => ({ path: `/depo-rafi/${p.slug}`, priority: 0.8 })),
    ...OTOMASYON_PAGES.map((p) => ({ path: `/otomasyon/${p.slug}`, priority: 0.8 })),
    { path: "/firma-ol", priority: 0.6 },
    { path: "/kvkk", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "monthly", priority: p.priority }));
}
