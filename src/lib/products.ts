/**
 * "Ürünler" vitrini. Satışı satıcı firma kendi mağazasında yapar; site yalnızca tanıtır ve yönlendirir
 * (ödeme, kargo, iade ve fatura satıcıya aittir). Bilgiler satıcının ürün sayfalarından alınmış,
 * kendi cümlelerimizle yazılmıştır. Yeni ürün eklemek için PRODUCTS listesine bir kayıt ekleyin ve
 * görselleri public/urunler/<slug>/ klasörüne koyun.
 */

export type ProductImage = { src: string; alt: string; w: number; h: number };

export type Seller = { name: string; about: string; url: string; phone: string; email: string };

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  tagline: string;
  summary: string;
  images: ProductImage[];
  highlights: { t: string; d: string }[];
  specs: [string, string][];
  sections: { h: string; p: string }[];
  steps?: { t: string; d: string }[];
  useCases?: { t: string; d: string }[];
  faq?: { q: string; a: string }[];
  buy: { label: string; platform: string; url: string };
  wholesale: { title: string; text: string; message: string };
  seller: Seller;
};

export const KLON: Seller = {
  name: "KLON",
  about: "Toptan aksesuar ve araç bakım ürünleri",
  url: "https://klontr.com",
  phone: "0554 254 04 04",
  email: "satis@klontr.com",
};

export const PRODUCTS: Product[] = [
  {
    slug: "oto-kurulama-bezi",
    name: "Premium Oto Kurulama Bezi",
    brand: "KLON",
    category: "Oto bakım",
    tagline: "Aracınızı tek geçişte, iz bırakmadan kurulayın.",
    summary:
      "Yoğun mikrofiber yapısıyla suyu yüzeyde dağıtmak yerine içine çeker; boya, cam, jant ve plastik yüzeylerde çizik bırakmadan kurular.",
    images: [
      { src: "/urunler/oto-kurulama-bezi/1.webp", alt: "KLON Premium Oto Kurulama Bezi, ambalajında", w: 933, h: 1400 },
      { src: "/urunler/oto-kurulama-bezi/2.webp", alt: "Açık hâlde mikrofiber oto kurulama bezi", w: 933, h: 1400 },
      { src: "/urunler/oto-kurulama-bezi/3.webp", alt: "Oto kurulama bezinin ölçüleri: 40 × 60 cm", w: 933, h: 1400 },
      { src: "/urunler/oto-kurulama-bezi/4.webp", alt: "Mikrofiber dokunun yakından görünümü", w: 933, h: 1400 },
      { src: "/urunler/oto-kurulama-bezi/5.webp", alt: "Katlanmış oto kurulama bezi", w: 933, h: 1400 },
    ],
    highlights: [
      { t: "Ultra emiş gücü", d: "Suyu hızla içine hapseder; paneller tek geçişte kurur." },
      { t: "Çizik bırakmaz", d: "Yumuşak dokusu boyaya zarar vermeden kurular, su lekesi bırakmaz." },
      { t: "Uzun ömürlü", d: "Defalarca yıkandıktan sonra da fiber yapısını ve emiş gücünü korur." },
    ],
    specs: [
      ["Ölçü", "40 × 60 cm"],
      ["Malzeme", "Yoğun mikrofiber"],
      ["Kullanım alanı", "Kaporta, cam, jant ve plastik yüzeyler"],
      ["Marka", "KLON"],
    ],
    sections: [
      {
        h: "Neden mikrofiber kurulama bezi?",
        p: "Yıkamadan sonra kurulanmayan su damlaları kuruyunca boyada leke ve mat bir görüntü bırakır. Sıradan havlular suyu yüzeyde dağıtırken mikrofiber bez suyu doğrudan içine çeker; hem zaman kazandırır hem de aracın parlaklığını korur.",
      },
      {
        h: "Kimler için?",
        p: "Aracına özen gösteren herkes için günlük bakımda, oto yıkama ve detaylı temizlik yapan işletmeler için de profesyonel kullanımda. Geniş yüzeyi büyük panelleri tek hamlede kurulamayı kolaylaştırır, esnek yapısı dar alanlara da rahatça ulaşır.",
      },
    ],
    buy: { label: "Trendyol'da satın al", platform: "Trendyol", url: "https://www.trendyol.com/magaza/klon-m-1062428?channelId=1&sst=0&sk=1" },
    wholesale: {
      title: "Oto yıkama ve galeriler için toptan",
      text: "İşletmeniz için toplu alım yapmak istiyorsanız yazın; toptan fiyatı satıcıdan alıp size iletelim.",
      message: "Merhaba, KLON Premium Oto Kurulama Bezi için toptan fiyat almak istiyorum.",
    },
    seller: KLON,
  },
  {
    slug: "lattecam",
    name: "LatteCam",
    brand: "KLON",
    category: "Kahve ve sunum",
    tagline: "Tek tıkla latte art: kahvenizin üzerine tarçınla tasarım.",
    summary:
      "Instant kameradan esinlenen, tamamen mekanik bir latte art cihazı. Stencil kartı takın, fincanın üzerine yerleştirin, deklanşöre basın; tasarım tarçınla süt köpüğüne aktarılır.",
    images: [
      { src: "/urunler/lattecam/1.webp", alt: "LatteCam ile tarçınla tasarım yapılmış latte", w: 1400, h: 788 },
      { src: "/urunler/lattecam/2.webp", alt: "Stencil kartı takılı LatteCam cihazı", w: 787, h: 1400 },
      { src: "/urunler/lattecam/3.webp", alt: "Üç farklı renkte LatteCam", w: 1400, h: 788 },
      { src: "/urunler/lattecam/4.webp", alt: "LatteCam stencil kartları", w: 788, h: 1400 },
      { src: "/urunler/lattecam/5.webp", alt: "Elde tutulan LatteCam stencil kartı", w: 788, h: 1400 },
    ],
    highlights: [
      { t: "Tamamen mekanik", d: "Elektrik veya pil gerektirmez." },
      { t: "24 stencil kart", d: "Kahve sözleri, hayvanlar, ikonlar, portreler ve farklı tasarımlar." },
      { t: "Saniyeler içinde", d: "Barista deneyimi gerekmez; kartı değiştirmek birkaç saniye sürer." },
    ],
    specs: [
      ["Çalışma", "Mekanik; elektrik veya pil gerekmez"],
      ["Paket", "24 farklı stencil kart"],
      ["Uygun içecekler", "Latte, cappuccino gibi süt köpüklü kahveler"],
      ["Desen malzemesi", "Tarçın"],
      ["Marka", "KLON"],
    ],
    sections: [
      {
        h: "LatteCam nedir?",
        p: "Klasik instant kamera tasarımından ilham alan LatteCam, kahve sunumunu daha yaratıcı ve eğlenceli hâle getirmek için tasarlanmış bir latte art cihazıdır. İçindeki mekanizma tarçını stencil kart üzerinden kontrollü biçimde süt köpüğüne aktarır; yazı, ikon, hayvan figürü veya portre tek hareketle fincanda belirir.",
      },
    ],
    steps: [
      { t: "Kartı takın", d: "Koleksiyondan bir kahve yazısı, ikon, portre veya figür seçip stencil kartı cihaza yerleştirin." },
      { t: "Fincana yerleştirin", d: "Cihazı süt köpüğü hazır latte veya cappuccino fincanınızın üzerine düzgünce konumlandırın." },
      { t: "Deklanşöre basın", d: "Mekanizma tarçını kart üzerinden köpüğe aktarır; tasarımınız fincanda belirir." },
    ],
    useCases: [
      { t: "Kafeler", d: "Standart latte sunumunu sosyal medyada paylaşılan bir deneyime dönüştürün." },
      { t: "Restoran ve oteller", d: "Kahve servisinde misafirlerin hatırlayacağı yaratıcı bir detay." },
      { t: "Ev", d: "Misafirlerinize kişiselleştirilmiş kahve sunumları hazırlayın." },
      { t: "Hediye", d: "Kahve tutkunları için farklı ve dikkat çekici bir hediye." },
    ],
    faq: [
      { q: "Elektrik veya pil gerekir mi?", a: "Hayır. LatteCam tamamen mekanik çalışır." },
      { q: "Kaç farklı tasarım yapılabilir?", a: "Pakette 24 farklı stencil kart bulunur." },
      { q: "Hangi kahvelerde kullanılır?", a: "Üzerinde süt köpüğü olan latte, cappuccino gibi kahvelerde." },
      { q: "Nerelerde kullanılabilir?", a: "Evde olduğu kadar kafe, restoran, otel ve etkinliklerde de kullanılabilir." },
    ],
    buy: { label: "Shopier'de satın al", platform: "Shopier", url: "https://www.shopier.com/klonmanisa/50880330" },
    wholesale: {
      title: "Kafe, otel ve restoranlar için toplu sipariş",
      text: "İşletmeniz için birden fazla LatteCam almak istiyorsanız yazın; toplu fiyatı satıcıdan alıp size iletelim.",
      message: "Merhaba, LatteCam için işletme / toplu sipariş fiyatı almak istiyorum.",
    },
    seller: KLON,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
