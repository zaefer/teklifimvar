/**
 * "Ürünler" vitrini. Müşteri sitede teklif talebi bırakır; talep panele düşer ve satıcı firmaya iletilir
 * (fiyat teklifi, satış, ödeme, kargo, iade ve fatura satıcıya aittir).
 *
 * Müşteri satıcıya bizi atlayarak gitmesin diye sitede satıcının adı, markası ve iletişim bilgileri gösterilmez;
 * satıcının adı müşteriye talep iletildikten sonra e-postayla bildirilir. `brand` ve `seller` yalnızca panel,
 * firma eşleştirme ve e-postalar içindir.
 *
 * Bilgiler satıcının kendi sitesindeki ürün sayfalarından alınmış, kendi cümlelerimizle yazılmıştır; görseller
 * satıcının kendi ürün fotoğraflarıdır (stok fotoğraf kullanılmadı). Yeni ürün: PRODUCTS listesine bir kayıt ekleyin,
 * görselleri public/urunler/<slug>/1.webp … olarak koyun.
 */

export type ProductImage = { src: string; alt: string; w: number; h: number };

export type Seller = { name: string; about: string; url: string; phone: string; email: string };

/** Vitrin grupları (listeleme sırası). */
export const PRODUCT_GROUPS = ["Oto bakım ve aksesuar", "Gurme ve bar", "Kahve ve sunum"] as const;
export type ProductGroup = (typeof PRODUCT_GROUPS)[number];

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: ProductGroup;
  tagline: string;
  summary: string;
  images: ProductImage[];
  highlights: { t: string; d: string }[];
  specs: [string, string][];
  sections: { h: string; p: string }[];
  steps?: { t: string; d: string }[];
  useCases?: { t: string; d: string }[];
  faq?: { q: string; a: string }[];
  wholesale: { title: string; text: string };
  seller: Seller;
};

export const KLON: Seller = {
  name: "KLON",
  about: "Toptan aksesuar ve araç bakım ürünleri",
  url: "https://klontr.com",
  phone: "0554 254 04 04",
  email: "satis@klontr.com",
};

const img = (slug: string, n: number, w: number, h: number, alt: string): ProductImage => ({ src: `/urunler/${slug}/${n}.webp`, alt, w, h });

export const PRODUCTS: Product[] = [
  {
    slug: "oto-kurulama-bezi",
    name: "Premium Oto Kurulama Bezi",
    brand: "KLON",
    category: "Oto bakım ve aksesuar",
    tagline: "Aracınızı tek geçişte, iz bırakmadan kurulayın.",
    summary:
      "Yoğun mikrofiber yapısıyla suyu yüzeyde dağıtmak yerine içine çeker; boya, cam, jant ve plastik yüzeylerde çizik bırakmadan kurular.",
    images: [
      img("oto-kurulama-bezi", 2, 933, 1400, "Açık hâlde mikrofiber oto kurulama bezi"),
      img("oto-kurulama-bezi", 3, 933, 1400, "Oto kurulama bezinin ölçüleri: 40 × 60 cm"),
      img("oto-kurulama-bezi", 4, 933, 1400, "Mikrofiber dokunun yakından görünümü"),
      img("oto-kurulama-bezi", 5, 933, 1400, "Katlanmış oto kurulama bezi"),
      img("oto-kurulama-bezi", 1, 933, 1400, "Oto kurulama bezi, ambalajında"),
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
    wholesale: {
      title: "Oto yıkama ve galeriler için toplu fiyat",
      text: "İşletmeniz için toplu alım yapacaksanız formda adedi yazın; toplu fiyat teklifi gelsin.",
    },
    seller: KLON,
  },
  {
    slug: "katlanabilir-guneslik",
    name: "Katlanabilir Araç Güneşliği",
    brand: "KLON",
    category: "Oto bakım ve aksesuar",
    tagline: "Ön camı kapatın, aracınız güneşte de serin kalsın.",
    summary:
      "İki yuvarlak panelden oluşan güneşlik ön camda güneşe karşı bir bariyer oluşturur; UV ışınlarını engeller ve park hâlinde iç mekânın ısınmasını azaltır. Kullanmadığınızda katlanıp küçük çantasına girer.",
    images: [
      img("katlanabilir-guneslik", 1, 1400, 1050, "Katlanabilir güneşlik bir aracın ön camında"),
      img("katlanabilir-guneslik", 2, 1184, 864, "Açık hâlde katlanabilir araç güneşliği"),
      img("katlanabilir-guneslik", 3, 933, 1400, "Güneşliğin açık ölçüleri: 150 × 70 cm"),
      img("katlanabilir-guneslik", 4, 933, 1400, "Katlanmış güneşlik çantasında: 25 × 23 cm"),
      img("katlanabilir-guneslik", 5, 1400, 1049, "Koli içinde toplu güneşlikler"),
    ],
    highlights: [
      { t: "Yüksek UV koruması", d: "Gösterge paneli, koltuk ve plastik parçaları güneşin solduran etkisinden korur." },
      { t: "Daha serin iç mekân", d: "Isı girişini azaltır; kapıyı açtığınızda o sıcak hava dalgası olmaz." },
      { t: "Katlanır, yer kaplamaz", d: "Kolayca açılıp toplanır; çantasıyla torpidoda taşınır." },
    ],
    specs: [
      ["Açık ölçü", "150 × 70 cm"],
      ["Katlanmış (çanta)", "25 × 23 cm"],
      ["Kullanım", "Ön cam"],
      ["Uyum", "Farklı araç modelleri için tasarlanmış"],
    ],
    sections: [
      {
        h: "Neden güneşlik?",
        p: "Yazın güneşte kalan aracın içi kısa sürede çok ısınır; gösterge paneli ve döşemeler zamanla solar, çatlar. Ön cama yerleştirilen güneşlik ısı girişini azaltarak iç mekânı korur, aracı soğutmak için klimaya daha az ihtiyaç duyarsınız.",
      },
    ],
    wholesale: {
      title: "Oto aksesuar mağazaları ve bayiler için toplu fiyat",
      text: "Mağazanız veya filonuz için toplu alım yapacaksanız formda adedi yazın; toplu fiyat teklifi gelsin.",
    },
    seller: KLON,
  },
  {
    slug: "semsiye-guneslik",
    name: "Şemsiye Araç Güneşliği",
    brand: "KLON",
    category: "Oto bakım ve aksesuar",
    tagline: "Şemsiye gibi açın, saniyeler içinde ön camı kapatın.",
    summary:
      "Şemsiye mekanizmasıyla saniyeler içinde açılıp kapanan, çok katmanlı yapısıyla güneş ışınlarını engelleyen araç güneşliği. Kapalıyken kılıfına girer, kolayca taşınır.",
    images: [
      img("semsiye-guneslik", 1, 1344, 768, "Açık hâlde şemsiye araç güneşliği"),
      img("semsiye-guneslik", 2, 768, 1344, "Şemsiye güneşlik ve taşıma kılıfı"),
      img("semsiye-guneslik", 3, 768, 1344, "Kapalı hâlde şemsiye güneşlik"),
      img("semsiye-guneslik", 4, 787, 1400, "Koli içinde toplu şemsiye güneşlikler"),
    ],
    highlights: [
      { t: "Saniyeler içinde kurulum", d: "Şemsiye gibi açılır ve kapanır; katlamakla uğraşmazsınız." },
      { t: "Çok katmanlı UV koruması", d: "Güneş ışınlarını yüksek oranda engeller, iç mekânı uzun süre serin tutar." },
      { t: "Kompakt taşıma", d: "Kapalıyken kılıfına girer; araçta yer kaplamaz." },
    ],
    specs: [
      ["Mekanizma", "Şemsiye tipi, açılır-kapanır"],
      ["Kullanım", "Ön cam"],
      ["Taşıma", "Kılıfıyla"],
      ["Uyum", "Farklı araç tipleri için tasarlanmış"],
    ],
    sections: [
      {
        h: "Klasik güneşlikten farkı",
        p: "Katlaması uğraştıran klasik güneşliklerin aksine şemsiye gibi açılıp kapanır. Çok katmanlı yapısı ön camda güçlü bir koruma oluşturur; koltuk döşemeleri, gösterge paneli ve plastik yüzeyler güneşin solduran ve çatlatan etkisinden korunur.",
      },
    ],
    wholesale: {
      title: "Oto aksesuar mağazaları ve bayiler için toplu fiyat",
      text: "Mağazanız veya filonuz için toplu alım yapacaksanız formda adedi yazın; toplu fiyat teklifi gelsin.",
    },
    seller: KLON,
  },
  {
    slug: "ragle",
    name: "Ragle (Uygulama Spatulası)",
    brand: "KLON",
    category: "Oto bakım ve aksesuar",
    tagline: "Cam filmi, folyo ve PPF uygulamalarında düzgün, kabarcıksız sonuç.",
    summary:
      "Esnek ve dayanıklı yapısıyla yüzeye tam oturan profesyonel uygulama aracı. Cam filmi, araç kaplama folyosu, PPF, seramik ve silikon uygulamalarında malzemeyi eşit yayar, fazlalığı temizce alır.",
    images: [
      img("ragle", 1, 600, 800, "Ragle ile araç camına film uygulaması"),
      img("ragle", 2, 600, 800, "6 inç ragle: 15,3 × 8,5 cm"),
      img("ragle", 3, 600, 800, "5 inç ragle: 12,5 × 8 cm"),
      img("ragle", 4, 600, 800, "4 inç ragle: 10 × 7,5 cm"),
    ],
    highlights: [
      { t: "Yüzeye tam uyum", d: "Esnek yapısı kavisli panellerde de eşit baskı sağlar." },
      { t: "Çizik bırakmaz", d: "Yumuşak ama sağlam yüzeyi uygulanan malzemeye zarar vermez." },
      { t: "Üç ölçü", d: "4, 5 ve 6 inç seçenekleri." },
    ],
    specs: [
      ["4 inç", "10 × 7,5 cm"],
      ["5 inç", "12,5 × 8 cm"],
      ["6 inç", "15,3 × 8,5 cm"],
      ["Kullanım", "Cam filmi, folyo, PPF, seramik, silikon, macun"],
    ],
    sections: [
      {
        h: "Kimler için?",
        p: "Kaplama ve cam filmi ustaları, detaylı temizlik ve boya hazırlığı yapan atölyeler ile kendi aracına uygulama yapmak isteyenler için. Geniş kenarı büyük panellerde tek geçişte çalışmayı kolaylaştırır, esnek formu köşelere ve dar alanlara ulaşır.",
      },
    ],
    wholesale: {
      title: "Kaplama atölyeleri için toplu fiyat",
      text: "Atölyeniz için birden fazla adet veya farklı ölçüler alacaksanız formda adedi ve ölçüleri yazın.",
    },
    seller: KLON,
  },
  {
    slug: "cok-amacli-spatula",
    name: "Çok Amaçlı Dayanıklı Spatula",
    brand: "KLON",
    category: "Oto bakım ve aksesuar",
    tagline: "Folyo, cam filmi ve silikon işlerinde temiz kenar, kolay sıyırma.",
    summary:
      "Dayanıklı plastikten üretilen, uzun uçlu uygulama spatulası. Folyo, cam filmi, seramik, yer döşemesi, alçıpan ve silikon işlerinde fazlalığı yüzeye zarar vermeden sıyırır; askı deliğiyle kolayca saklanır.",
    images: [
      img("cok-amacli-spatula", 1, 933, 1400, "22 cm çok amaçlı spatula"),
      img("cok-amacli-spatula", 2, 538, 783, "20 cm çok amaçlı spatula"),
    ],
    highlights: [
      { t: "İki boy", d: "20 cm ve 22 cm seçenekleri." },
      { t: "Yüzeye zarar vermez", d: "Kenarları fazlalığı temizce alırken yüzeyi çizmez." },
      { t: "Askı delikli", d: "Kullanmadığınızda duvara veya kancaya asarak saklayın." },
    ],
    specs: [
      ["Uzunluk", "20 cm veya 22 cm"],
      ["Genişlik", "11 cm"],
      ["Malzeme", "Dayanıklı plastik"],
      ["Kullanım", "Folyo, cam filmi, seramik, yer döşemesi, alçıpan, silikon"],
    ],
    sections: [
      {
        h: "Nerede işe yarar?",
        p: "Araç kaplama ve cam filmi uygulamalarında folyonun kenarlarını oturtmak, silikon ve derz işlerinde fazlalığı almak, döşeme ve alçıpan işlerinde düzgün bir bitiş elde etmek için. Ergonomik formu uzun süreli kullanımda da rahat kavranır.",
      },
    ],
    wholesale: {
      title: "Usta ve atölyeler için toplu fiyat",
      text: "Ekibiniz veya mağazanız için toplu alım yapacaksanız formda adedi ve boyu yazın.",
    },
    seller: KLON,
  },
  {
    slug: "viski-tutsu-seti",
    name: "Viski Tütsü Seti",
    brand: "KLON",
    category: "Gurme ve bar",
    tagline: "Kadehinize doğal ağaç dumanıyla aroma katın.",
    summary:
      "Doğal ağaç yongalarının dumanını kadehin üzerinde tutarak viskiye dumanlı ve daha derin bir aroma katan tütsüleme seti. Sunumu da misafirleriniz için küçük bir gösteriye dönüştürür.",
    images: [img("viski-tutsu-seti", 1, 864, 1184, "Viski tütsü seti, tütsü talaşları ve soğutma taşlarıyla bir bar tezgâhında")],
    highlights: [
      { t: "Doğal aromalar", d: "Meşe, ceviz, elma ve kiraz yongalarıyla farklı tat profilleri." },
      { t: "Gösterişli sunum", d: "Duman ritüeli misafir ağırlamalarında dikkat çeker." },
      { t: "Dayanıklı ekipman", d: "Uzun ömürlü parçalarla tekrar tekrar kullanılır." },
    ],
    specs: [
      ["Yonga seçenekleri", "Meşe, ceviz, elma, kiraz"],
      ["Kullanım", "Yongalar pürmüzle yakılır, duman tütsü kapağıyla kadehte tutulur"],
    ],
    sections: [
      {
        h: "Nasıl çalışır?",
        p: "Ağaç yongaları yakıldığında oluşan duman, kadehin üzerinde kontrollü bir tabaka hâlinde tutulur. Birkaç saniyelik temasla viskinin kokusu ve tadı daha yumuşak ve daha karakterli bir hâl alır. Farklı yongalar deneyerek kendi damak zevkinize uygun aromayı bulabilirsiniz.",
      },
    ],
    useCases: [
      { t: "Ev ve özel davetler", d: "Misafir ağırlamalarında unutulmayan bir sunum." },
      { t: "Bar ve restoranlar", d: "Menüye dumanlı içim ritüeli ekleyin." },
      { t: "Hediye", d: "Viski severler için farklı bir hediye." },
    ],
    wholesale: {
      title: "Bar, restoran ve hediyelik için toplu fiyat",
      text: "İşletmeniz veya kurumsal hediye için toplu alım yapacaksanız formda adedi yazın.",
    },
    seller: KLON,
  },
  {
    slug: "tutsu-talasi",
    name: "Tütsü Talaşı (Aromalı Ağaç Yongası)",
    brand: "KLON",
    category: "Gurme ve bar",
    tagline: "Dört aroma: kiraz, meşe, elma ve pekan cevizi.",
    summary:
      "Viski tütsüleme için hazırlanmış doğal ağaç yongaları. Meşe daha güçlü ve olgun, elma ve kiraz daha yumuşak ve meyvemsi bir duman aroması verir.",
    images: [
      img("tutsu-talasi", 1, 864, 1184, "Dört farklı aromada tütsü talaşı paketleri"),
      img("tutsu-talasi", 2, 1050, 1400, "Kiraz aromalı tütsü talaşı"),
      img("tutsu-talasi", 3, 1050, 1400, "Meşe aromalı tütsü talaşı"),
      img("tutsu-talasi", 4, 1050, 1400, "Elma aromalı tütsü talaşı"),
      img("tutsu-talasi", 5, 1050, 1400, "Pekan cevizi aromalı tütsü talaşı"),
    ],
    highlights: [
      { t: "Doğal ağaç yongası", d: "Dengeli ve doğal bir duman aroması." },
      { t: "Dört aroma", d: "Kiraz, meşe, elma ve pekan cevizi." },
      { t: "Kolay tütsüleme", d: "Her seviyeden kullanıcı için hızlı ve pratik." },
    ],
    specs: [
      ["Aromalar", "Kiraz, meşe, elma, pekan cevizi"],
      ["Kullanım", "Viski tütsüleme setleriyle"],
    ],
    sections: [
      {
        h: "Hangi aroma ne verir?",
        p: "Meşe yongası daha güçlü ve olgun bir karakter katar; elma ve kiraz gibi meyve ağaçları daha yumuşak, hafif tatlımsı bir denge sağlar; pekan cevizi sıcak ve yuvarlak bir aroma verir. Aromaları değiştirerek her içimde farklı bir deneyim yaşayabilirsiniz.",
      },
    ],
    wholesale: {
      title: "Bar ve restoranlar için toplu fiyat",
      text: "Düzenli kullanım için toplu alım yapacaksanız formda adedi ve istediğiniz aromaları yazın.",
    },
    seller: KLON,
  },
  {
    slug: "viski-sogutma-tasi",
    name: "Viski Soğutma Taşı",
    brand: "KLON",
    category: "Gurme ve bar",
    tagline: "Buzsuz soğutma: viskiniz sulanmadan soğusun.",
    summary:
      "Dondurucuda bekletilip bardağa konan doğal taşlar içeceği sulandırmadan soğutur; viskinin aroması ve kıvamı korunur.",
    images: [
      img("viski-sogutma-tasi", 1, 864, 1184, "Ahşap üzerinde viski soğutma taşları"),
      img("viski-sogutma-tasi", 2, 933, 1400, "Gri ve bej viski soğutma taşları"),
      img("viski-sogutma-tasi", 3, 933, 1400, "Bej viski soğutma taşları"),
      img("viski-sogutma-tasi", 4, 933, 1400, "Gri viski soğutma taşları"),
    ],
    highlights: [
      { t: "Sulandırmaz", d: "Buz gibi erimez; viskinin tadı ve aroması bozulmaz." },
      { t: "Doğal taş", d: "Koku ve tat bırakmayan doğal taşlardan." },
      { t: "Tekrar kullanılabilir", d: "Suyla durulayıp yeniden dondurucuya koymanız yeterli." },
    ],
    specs: [
      ["Kullanım", "Birkaç saat dondurucuda bekletip bardağa ekleyin"],
      ["Temizlik", "Suyla durulama"],
      ["Malzeme", "Doğal taş"],
    ],
    sections: [
      {
        h: "Neden buz yerine taş?",
        p: "Buz eridikçe içeceği sulandırır ve viskinin aroması zayıflar. Soğutma taşları içeceği hızla soğutur ve bu soğukluğu uzun süre korur; sohbet uzasa da viskiniz ideal sıcaklığında kalır. Yüzeyleri bardağı çizmeyecek şekilde işlenmiştir.",
      },
    ],
    useCases: [
      { t: "Ev", d: "Viskinizi sulandırmadan, ideal sıcaklıkta için." },
      { t: "Bar ve restoranlar", d: "Buzsuz servis isteyen misafirler için." },
      { t: "Hediye", d: "Viski severler için şık ve kullanışlı bir hediye." },
    ],
    wholesale: {
      title: "Bar, restoran ve hediyelik için toplu fiyat",
      text: "İşletmeniz veya kurumsal hediye için toplu alım yapacaksanız formda adedi yazın.",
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
      img("lattecam", 1, 1400, 788, "LatteCam ile tarçınla tasarım yapılmış latte"),
      img("lattecam", 2, 787, 1400, "Stencil kartı takılı LatteCam cihazı"),
      img("lattecam", 3, 1400, 788, "Üç farklı renkte LatteCam"),
      img("lattecam", 4, 788, 1400, "LatteCam stencil kartları"),
      img("lattecam", 5, 788, 1400, "Elde tutulan LatteCam stencil kartı"),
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
    wholesale: {
      title: "Kafe, otel ve restoranlar için toplu fiyat",
      text: "Birden fazla LatteCam almak istiyorsanız formda adedi yazın; toplu fiyat teklifi gelsin.",
    },
    seller: KLON,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
