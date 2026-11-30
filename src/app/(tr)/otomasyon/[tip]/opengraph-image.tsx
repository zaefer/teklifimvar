import { ogSize, renderOg } from "@/lib/og";
import { OTOMASYON_PAGES, findOtomasyonPage } from "@/lib/content";

export const alt = "Sana Teklifim Var";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return OTOMASYON_PAGES.map((p) => ({ tip: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ tip: string }> }) {
  const page = findOtomasyonPage((await params).tip);
  return renderOg({ eyebrow: page?.eyebrow ?? "Sana Teklifim Var", title: page?.h1 ?? "Tek formla", highlight: page?.h1Highlight ?? "birden fazla teklif" });
}
