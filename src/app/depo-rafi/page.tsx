import type { Metadata } from "next";
import { AsideList, CategoryLanding } from "@/components/category-landing";
import { SeoContent } from "@/components/seo-content";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/seo";
import { CATEGORY_GUIDES, RAF_PAGES } from "@/lib/content";
import { RafForm } from "@/components/forms/category-fields";

export const metadata: Metadata = {
  title: { absolute: "Depo Rafı Teklifi Al · Palet Rafı, Mezanin | Teklifim Var" },
  description:
    "Palet rafı, drive-in, mezanin ve hafif yük rafı için tek formla birden fazla firmadan ücretsiz teklif alın. Ölçüleri bilmiyorsanız fotoğraf yeterli.",
  alternates: { canonical: "/depo-rafi" },
};

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Depo Rafı", path: "/depo-rafi" },
];

export default function DepoRafiPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: "Depo Rafı teklifi", description: String(metadata.description), path: "/depo-rafi", serviceType: "Depo rafı teklif toplama" }),
          faqLd(CATEGORY_GUIDES.raf.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
    <CategoryLanding
      breadcrumbs={crumbs}
      below={
        <SeoContent
          sections={CATEGORY_GUIDES.raf.sections}
          faqs={CATEGORY_GUIDES.raf.faqs}
          relatedTitle="Raf tipine göre teklif al"
          related={RAF_PAGES.map((p) => ({ href: `/depo-rafi/${p.slug}`, label: `${p.short} teklifi` }))}
        />
      }
      eyebrow="Depo rafı teklifi"
      title={
        <>
          Depo rafı için tek formla <span className="text-brand-400">birden fazla teklif</span> alın
        </>
      }
      subtitle="Palet rafından mezanine, yeni depodan mevcut depoya eklemeye kadar. Ölçüleri bilmiyorsanız sorun değil: fotoğraf yükleyin, gerisini birlikte netleştirelim."
      bullets={["Ücretsiz", "Bağlayıcı değil", "Montajlı / montajsız", "Türkiye geneli"]}
      form={<RafForm />}
      aside={
        <AsideList
          title="Hangi raf bana uygun?"
          items={[
            { t: "Palet rafı", d: "Farklı ürünleri paletle depoluyor ve her palete hızlı erişmek istiyorsanız." },
            { t: "Drive-in", d: "Aynı üründen çok sayıda paleti az alanda depolamak istiyorsanız." },
            { t: "Mezanin (asma kat)", d: "Tavan yüksekliğiniz fazlaysa ve kullanım alanını ikiye katlamak istiyorsanız." },
            { t: "Hafif / orta yük", d: "Koli, yedek parça veya arşiv gibi elle yüklenen ürünler için." },
          ]}
        />
      }
    />
    </>
  );
}
