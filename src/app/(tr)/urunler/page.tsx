import type { Metadata } from "next";
import { ProductsView } from "@/views/products";
import { site } from "@/config/site";

const description = "Anlaşmalı firmalarımızın seçili ürünleri: KLON Premium Oto Kurulama Bezi ve LatteCam. Ücretsiz teklif isteyin, satıcı sizi arasın.";

export const metadata: Metadata = {
  title: { absolute: `Ürünler | ${site.name}` },
  description,
  alternates: { canonical: "/urunler" },
  openGraph: { type: "website", siteName: site.name, locale: "tr_TR", title: "Ürünler", description, url: "/urunler" },
};

export default function Page() {
  return <ProductsView />;
}
