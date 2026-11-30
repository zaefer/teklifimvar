import type { Metadata } from "next";
import { AsideList, CategoryLanding } from "@/components/category-landing";
import { OtomasyonForm } from "@/components/forms/category-fields";

export const metadata: Metadata = {
  title: "Otomasyon ve elektrik malzemesi teklifi al",
  description:
    "PLC, HMI, sürücü ve şalt malzemesi tedariki, pano imalatı ve otomasyon projeleri için malzeme listenizi yükleyin, birden fazla firmadan teklif alın.",
  alternates: { canonical: "/otomasyon" },
};

export default function OtomasyonPage() {
  return (
    <CategoryLanding
      eyebrow="Otomasyon & elektrik teklifi"
      title={
        <>
          Malzeme listenizi yükleyin, <span className="text-amber-400">teklifler gelsin</span>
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
  );
}
