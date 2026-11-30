import type { Metadata } from "next";
import { AsideList, CategoryLanding } from "@/components/category-landing";
import { RafForm } from "@/components/forms/category-fields";

export const metadata: Metadata = {
  title: "Depo rafı teklifi al",
  description:
    "Palet rafı, drive-in, mezanin ve hafif yük rafları için tek formla birden fazla firmadan ücretsiz teklif alın. Ölçüleri bilmiyorsanız fotoğraf yüklemeniz yeterli.",
  alternates: { canonical: "/depo-rafi" },
};

export default function DepoRafiPage() {
  return (
    <CategoryLanding
      eyebrow="Depo rafı teklifi"
      title={
        <>
          Depo rafı için tek formla <span className="text-amber-400">birden fazla teklif</span> alın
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
  );
}
