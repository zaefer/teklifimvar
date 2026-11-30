import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/depo-rafi", "/otomasyon", "/firma-ol", "/kvkk"].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "/kvkk" ? 0.2 : 0.8,
  }));
}
