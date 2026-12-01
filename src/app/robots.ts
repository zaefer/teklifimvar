import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const disallow = ["/admin", "/tesekkurler", "/firma-ol/tesekkurler", "/en/thank-you", "/en/suppliers/thank-you", "/geri-bildirim", "/en/feedback", "/firma-sunumu"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // Yapay zekâ arama ve asistan botları: içerik açıkça izinli (yanıtlarda kaynak gösterilebilmek için).
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"],
        allow: "/",
        disallow,
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
