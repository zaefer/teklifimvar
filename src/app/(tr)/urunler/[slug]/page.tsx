import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/views/products";
import { PRODUCTS, getProduct } from "@/lib/products";
import { site } from "@/config/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/urunler/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const title = `${p.brand} ${p.name}`;
  return {
    title: { absolute: `${title} | ${site.name}` },
    description: p.summary,
    alternates: { canonical: `/urunler/${p.slug}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "tr_TR",
      title,
      description: p.summary,
      url: `/urunler/${p.slug}`,
      images: [{ url: p.images[0].src, width: p.images[0].w, height: p.images[0].h, alt: p.images[0].alt }],
    },
  };
}

export default async function Page({ params }: PageProps<"/urunler/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return <ProductView p={p} />;
}
