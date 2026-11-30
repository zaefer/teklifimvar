import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";
import { site } from "@/config/site";
import { SourceTracker } from "@/components/source-tracker";
import { Analytics } from "@/components/analytics";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Depo Rafı ve Otomasyon Teklifi Al | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: site.name,
    title: `${site.name} · Tek formla birden fazla teklif`,
    description: site.description,
  },
  formatDetection: { telephone: false },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#070e24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Yazı tipleri sayfa açılır açılmaz indirilsin (geç yüklenip sayfayı kaydırmasın).
  preload("/fonts/urbanist-latin-wght-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  preload("/fonts/urbanist-latin-ext-wght-normal.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={[organizationLd(), websiteLd()]} />
        {children}
        <SourceTracker />
        <Analytics />
      </body>
    </html>
  );
}
