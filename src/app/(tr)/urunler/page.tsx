import type { Metadata } from "next";
import { ProductsView } from "@/views/products";
import { site } from "@/config/site";

const description = "Oto bakım ve aksesuar, gurme ve bar, kahve sunumu ürünleri: oto kurulama bezi, araç güneşliği, ragle, viski tütsü seti, LatteCam ve daha fazlası. Ücretsiz teklif isteyin, satıcı sizi arasın.";

export const metadata: Metadata = {
  title: { absolute: `Ürünler | ${site.name}` },
  description,
  alternates: { canonical: "/urunler" },
  openGraph: { type: "website", siteName: site.name, locale: "tr_TR", title: "Ürünler", description, url: "/urunler" },
};

export default function Page() {
  return <ProductsView />;
}
