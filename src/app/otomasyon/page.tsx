import type { Metadata } from "next";
import { AsideList, CategoryLanding } from "@/components/category-landing";
import { SeoContent } from "@/components/seo-content";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/seo";
import { CATEGORY_GUIDES, OTOMASYON_PAGES } from "@/lib/content";
import { OtomasyonForm } from "@/components/forms/category-fields";

export const metadata: Metadata = {
  title: { absolute: "Otomasyon ve Elektrik Malzemesi Teklifi Al | Teklifim Var" },
  description:
    "PLC, HMI, sürücü ve şalt malzemesi tedariki, pano imalatı ve otomasyon projeleri için malzeme listenizi yükleyin, birden fazla firmadan teklif alın.",
  alternates: { canonical: "/otomasyon" },
};

const crumbs = [
  { name: "Ana sayfa", path: "/" },
  { name: "Otomasyon & Elektrik", path: "/otomasyon" },
];

export default function OtomasyonPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: "Otomasyon & Elektrik teklifi", description: String(metadata.description), path: "/otomasyon", serviceType: "Otomasyon ve elektrik teklif toplama" }),
          faqLd(CATEGORY_GUIDES.otomasyon.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
    <CategoryLanding
      breadcrumbs={crumbs}
      below={
        <SeoContent
          sections={CATEGORY_GUIDES.otomasyon.sections}
          faqs={CATEGORY_GUIDES.otomasyon.faqs}
          relatedTitle="Hizmete göre teklif al"
          related={OTOMASYON_PAGES.map((p) => ({ href: `/otomasyon/${p.slug}`, label: `${p.short} teklifi` }))}
        />
      }
      eyebrow="Otomasyon & elektrik teklifi"
      title={
        <>
          Malzeme listenizi yükleyin, <span className="text-brand-400">teklifler gelsin</span>
        </>
      }
      subtitle="PLC, HMI, sürücü, kontaktör ve şalt malzemeleri; elektrik panosu imalatı ve otomasyon projeleri için birden fazla firmadan karşılaştırmalı teklif alın."
      bullets={["Ücretsiz", "Excel / PDF liste yükleme", "Muadil ürün seçeneği", "Türkiye geneli"]}
      form={<OtomasyonForm />}
      aside={
        <AsideList
          title="Neleri sorabilirsiniz?"
          items={[
            { t: "Malzeme tedariki", d: "Schneider Electric, Siemens, ABB gibi markaların ürünleri veya muadilleri." },
            { t: "Pano imalatı", d: "Projenize göre dağıtım, kumanda ve otomasyon panoları." },
            { t: "Otomasyon projesi", d: "PLC / HMI / SCADA yazılımı, revizyon ve devreye alma." },
            { t: "Daha iyi fiyat için ipucu", d: "Ürün kodlarını ve adetleri eksiksiz yazın; muadil kabul ediyorsanız belirtin." },
          ]}
        />
      }
    />
    </>
  );
}
