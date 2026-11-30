import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "./globals.css";
import { site } from "@/config/site";
import { SourceTracker } from "@/components/source-tracker";
import { Analytics } from "@/components/analytics";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Depo rafı ve otomasyon için karşılaştırmalı teklif`,
    template: `%s · ${site.name}`,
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
};

export const viewport: Viewport = {
  themeColor: "#070e24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <SourceTracker />
        <Analytics />
      </body>
    </html>
  );
}
