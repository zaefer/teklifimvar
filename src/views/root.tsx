import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { site } from "@/config/site";
import { SourceTracker } from "@/components/source-tracker";
import { Analytics } from "@/components/analytics";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo";
import { LangProvider } from "@/i18n/client";
import { getDict, HTML_LANG, OG_LOCALE, type Lang } from "@/i18n";
import { envValue } from "@/config/env-value";

/** Her dilin kök belgesi için ortak üst bilgiler. */
export function rootMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: `${t.meta.homeTitle} | ${site.name}`, template: `%s | ${site.name}` },
    description: t.meta.description,
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      siteName: site.name,
      title: `${site.name} · ${t.meta.ogTitle}`,
      description: t.meta.description,
    },
    formatDetection: { telephone: false },
    ...(envValue(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION)
      ? { verification: { google: envValue(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION) } }
      : {}),
  };
}

export const rootViewport: Viewport = {
  themeColor: "#070e24",
  width: "device-width",
  initialScale: 1,
};

/** <html> ve <body>: dil özniteliği, yazı tipi ön yüklemesi, yapılandırılmış veri ve ölçüm. */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  // Yazı tipleri sayfa açılır açılmaz indirilsin (geç yüklenip sayfayı kaydırmasın).
  preload("/fonts/urbanist-latin-wght-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/urbanist-latin-ext-wght-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={HTML_LANG[lang]} className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <LangProvider lang={lang}>
          {children}
          <SourceTracker />
          <Analytics />
        </LangProvider>
      </body>
    </html>
  );
}
