/**
 * SEO ve yapay zekâ arama motorları için bilgilendirici içerikler.
 * Her alt sayfa hem Google aramalarına hem de reklam açılış sayfasına uygun yazılmıştır:
 * başlık (H1) reklam metniyle eşleşir, form ilgili seçenek seçili gelir.
 * Fiyat rakamı verilmez; fiyatı belirleyen etkenler açıklanır.
 */

export type Section = { h: string; p?: string; items?: string[] };
export type Faq = { q: string; a: string };

export type TopicPage = {
  slug: string;
  /** Sayfa sekmesi ve Google başlığı */
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  h1Highlight: string;
  intro: string;
  bullets: string[];
  /** Formda önceden seçili gelecek değer */
  preset: string;
  sections: Section[];
  faqs: Faq[];
  /** Kısa ad (menü, iç bağlantılar) */
  short: string;
};

export const RAF_PAGES: TopicPage[] = [
  {
    slug: "palet-rafi",
    short: "Palet rafı",
    preset: "palet",
    title: "Palet Rafı Teklifi Al · Selektif Palet Raf Sistemleri",
    description:
      "Palet rafı için tek formla birden fazla firmadan ücretsiz teklif alın. Fiyatı belirleyen etkenler, hazırlamanız gerekenler ve güvenlik standartları.",
    eyebrow: "Palet rafı teklifi",
    h1: "Palet rafı için",
    h1Highlight: "birden fazla teklif alın",
    intro:
      "Selektif palet rafı, her palete forkliftle doğrudan erişim sağlayan ve depolarda en yaygın kullanılan raf sistemidir. Farklı ürünleri paletle depolayan işletmeler için esnek ve ekonomik bir çözümdür.",
    bullets: ["Ücretsiz", "Bağlayıcı değil", "Montajlı / montajsız", "Türkiye geneli"],
    sections: [
      {
        h: "Palet rafı kimler için uygun?",
        items: [
          "Çok sayıda farklı ürünü (SKU) paletle depolayan lojistik ve üretim depoları",
          "Her palete hızlı ve tek tek erişim gereken operasyonlar",
          "Forklift veya reach truck ile çalışan depolar",
        ],
      },
      {
        h: "Palet rafı fiyatını neler belirler?",
        items: [
          "Palet pozisyonu (göz) sayısı ve kat sayısı",
          "Palet başına ağırlık ve buna göre seçilen dikme ve kiriş kesitleri",
          "Raf yüksekliği ve koridor genişliği",
          "Kullanılan istif ekipmanı (forklift, reach truck)",
          "Montaj, nakliye ve zemine ankraj",
          "Deponun bulunduğu deprem bölgesine göre statik hesap",
        ],
      },
      {
        h: "Teklif isterken hazırlamanız gerekenler",
        items: [
          "Depo ölçüleri: en, boy ve kullanılabilir tavan yüksekliği",
          "Palet ölçüsü (Euro 80×120 veya 100×120) ve en ağır paletin ağırlığı",
          "Forklift tipi ve kaldırma yüksekliği",
          "Hedeflediğiniz palet adedi",
          "Varsa depo planı veya fotoğrafı",
        ],
      },
      {
        h: "Güvenlik ve standartlar",
        p: "Palet rafları taşıma kapasitesini gösteren yük etiketiyle kullanılmalı ve düzenli olarak kontrol edilmelidir. Avrupa'da palet raflarının tasarımında EN 15512, kullanım ve bakımında EN 15635 standartları esas alınır; deprem bölgelerinde sismik tasarım (EN 16681) ayrıca önem taşır. Teklif aldığınız firmalara statik hesap yapıp yapmadıklarını ve montaj sonrası kontrol sunup sunmadıklarını sorun.",
      },
    ],
    faqs: [
      {
        q: "Palet rafı kaç kat olabilir?",
        a: "Kat sayısı; tavan yüksekliğine, palet yüksekliğine ve forkliftinizin kaldırma yüksekliğine bağlıdır. Firmalar ölçülerinize göre en verimli yerleşimi önerir.",
      },
      {
        q: "İkinci el palet rafı almak mantıklı mı?",
        a: "Olabilir; ancak dikme ve kirişlerde ezilme, eğilme ve parça uyumluluğu mutlaka kontrol edilmelidir. Formda ikinci el teklifleri de değerlendirdiğinizi belirtebilirsiniz.",
      },
      {
        q: "Palet rafı montajı ne kadar sürer?",
        a: "Projenin büyüklüğüne göre değişir; küçük depolarda birkaç gün, büyük projelerde birkaç hafta sürebilir. Net süreyi teklif veren firma keşiften sonra bildirir.",
      },
    ],
  },
  {
    slug: "drive-in-raf",
    short: "Drive-in raf",
    preset: "drive-in",
    title: "Drive-in Raf Teklifi Al · Yoğun Depolama Sistemleri",
    description:
      "Drive-in raf sistemi için birden fazla firmadan ücretsiz teklif alın. Drive-in ile palet rafı farkı, kimler için uygun olduğu ve fiyatı belirleyen etkenler.",
    eyebrow: "Drive-in raf teklifi",
    h1: "Drive-in raf için",
    h1Highlight: "birden fazla teklif alın",
    intro:
      "Drive-in raf sistemlerinde forklift raf koridorunun içine girerek paletleri raylara yerleştirir. Aynı üründen çok sayıda paleti az alanda depolamak için en yüksek yoğunluğu sağlayan çözümlerden biridir.",
    bullets: ["Ücretsiz", "Bağlayıcı değil", "Soğuk hava deposuna uygun seçenekler", "Türkiye geneli"],
    sections: [
      {
        h: "Drive-in raf kimler için uygun?",
        items: [
          "Az çeşit, çok adet ürün depolayan işletmeler (ör. içecek, gıda)",
          "Soğuk hava depoları gibi alanın pahalı olduğu tesisler",
          "Partiler hâlinde giriş ve çıkış yapılan ürünler",
        ],
      },
      {
        h: "Dikkat edilmesi gerekenler",
        items: [
          "Drive-in sistem genellikle son giren ilk çıkar (LIFO) mantığıyla çalışır; ilk giren ilk çıkar (FIFO) gerekiyorsa drive-through tasarımı değerlendirilmelidir",
          "Palet kalitesi ve ölçülerin tutarlı olması önemlidir",
          "Forklift operatörlerinin raf içinde çalışmaya uygun olması gerekir",
        ],
      },
      {
        h: "Drive-in raf fiyatını neler belirler?",
        items: [
          "Koridor derinliği (arka arkaya palet sayısı) ve kat sayısı",
          "Palet ağırlığı",
          "Soğuk oda gibi ortam koşulları ve buna uygun yüzey kaplaması",
          "Montaj ve zemine ankraj",
        ],
      },
    ],
    faqs: [
      {
        q: "Drive-in raf ile palet rafı arasındaki fark nedir?",
        a: "Palet rafında her palete doğrudan erişirsiniz. Drive-in'de ise aynı üründen çok sayıda paleti daha az alanda, daha yoğun depolarsınız ama her palete tek tek erişemezsiniz.",
      },
      {
        q: "Drive-in raf soğuk hava deposunda kullanılır mı?",
        a: "Evet, drive-in sistemler soğuk hava depolarında sık kullanılır. Ortam koşullarına uygun yüzey kaplamasını teklif isterken belirtin.",
      },
    ],
  },
  {
    slug: "mezanin-kat",
    short: "Mezanin kat",
    preset: "mezanin",
    title: "Mezanin Kat Teklifi Al · Çelik Asma Kat",
    description:
      "Çelik mezanin (asma kat) için birden fazla firmadan ücretsiz teklif alın. Kullanım alanları, fiyatı belirleyen etkenler ve hazırlamanız gerekenler.",
    eyebrow: "Mezanin kat teklifi",
    h1: "Mezanin kat için",
    h1Highlight: "birden fazla teklif alın",
    intro:
      "Çelik mezanin kat, mevcut depo veya üretim alanınızın üstüne ikinci bir kullanım alanı ekler. Tavan yüksekliğiniz uygunsa yeni bina yapmadan kullanılabilir alanınızı önemli ölçüde artırabilirsiniz.",
    bullets: ["Ücretsiz", "Bağlayıcı değil", "Keşif talep edebilirsiniz", "Türkiye geneli"],
    sections: [
      {
        h: "Mezanin kat nerelerde kullanılır?",
        items: [
          "Raflı depolama alanı (raf destekli mezanin)",
          "Ofis, soyunma odası veya paketleme alanı",
          "Üretim hattının üstünde ek depolama",
        ],
      },
      {
        h: "Mezanin kat fiyatını neler belirler?",
        items: [
          "Alan (m²) ve metrekare başına taşıma kapasitesi",
          "Döşeme tipi: sac, ızgara veya ahşap kaplama",
          "Merdiven, korkuluk, yük kapısı ve yangın gereksinimleri",
          "Kolonların zemine aktardığı yük ve zeminin durumu",
        ],
      },
      {
        h: "Teklif isterken hazırlamanız gerekenler",
        items: [
          "Mezanin yapılacak alanın ölçüleri ve tavan yüksekliği",
          "Mezaninin üstünde ne yapılacağı (depolama, ofis, üretim)",
          "Taşınacak yük",
          "Yükün nasıl çıkarılacağı (forklift, yük asansörü, elle)",
        ],
      },
      {
        h: "Proje ve izinler",
        p: "Mezanin kat, kullanımına ve büyüklüğüne göre yapı niteliği taşıyabilir. Statik proje ve gerekli izinler konusunda teklif aldığınız firmalardan bilgi isteyin.",
      },
    ],
    faqs: [
      {
        q: "Mezanin için tavan yüksekliği ne kadar olmalı?",
        a: "Hem altında hem üstünde rahat çalışılabilecek yükseklik gerekir; genellikle 5 metre ve üzeri tavan yüksekliğinde verimli sonuç alınır. Kesin değerlendirmeyi firmalar keşifte yapar.",
      },
      {
        q: "Mezanin kat sökülüp taşınabilir mi?",
        a: "Cıvatalı çelik mezaninler genellikle sökülüp başka bir alana yeniden kurulabilir.",
      },
    ],
  },
  {
    slug: "hafif-yuk-rafi",
    short: "Hafif ve orta yük rafı",
    preset: "hafif-orta",
    title: "Hafif ve Orta Yük Rafı Teklifi Al · Depo ve Arşiv Rafları",
    description:
      "Koli, yedek parça ve arşiv için hafif ve orta yük rafı teklifi alın. Kullanım alanları, fiyatı belirleyen etkenler ve sık sorulan sorular.",
    eyebrow: "Hafif / orta yük rafı teklifi",
    h1: "Hafif ve orta yük rafı için",
    h1Highlight: "birden fazla teklif alın",
    intro:
      "Hafif ve orta yük rafları; koli, kutu, yedek parça ve arşiv gibi elle yüklenen ürünler için kullanılır. Bulonsuz (geçmeli) modeller hızlı kurulur ve raf seviyeleri kolayca ayarlanır.",
    bullets: ["Ücretsiz", "Bağlayıcı değil", "Montajlı / montajsız", "Türkiye geneli"],
    sections: [
      {
        h: "Nerelerde kullanılır?",
        items: ["E-ticaret ve sipariş toplama alanları", "Yedek parça ve malzeme depoları", "Arşiv odaları", "Mağaza arka depoları"],
      },
      {
        h: "Fiyatı neler belirler?",
        items: [
          "Raf boyu, derinliği ve yüksekliği",
          "Raf katı başına taşıma kapasitesi",
          "Kat ve modül adedi",
          "Malzeme ve yüzey kaplaması (boya, galvaniz)",
          "Montaj",
        ],
      },
    ],
    faqs: [
      {
        q: "Hafif yük rafı kaç kilogram taşır?",
        a: "Modele göre değişir; raf katı başına taşıma kapasitesi üreticinin teknik föyünde belirtilir. İhtiyacınızı formda yazın, uygun model önerilsin.",
      },
      {
        q: "Rafı kendim kurabilir miyim?",
        a: "Bulonsuz modellerin çoğu basit aletlerle kurulabilir. Dilerseniz montajlı teklif de isteyebilirsiniz.",
      },
    ],
  },
  {
    slug: "konsol-raf",
    short: "Konsol (cantilever) raf",
    preset: "konsol",
    title: "Konsol (Cantilever) Raf Teklifi Al · Uzun Malzeme Depolama",
    description:
      "Boru, profil, kereste ve levha gibi uzun malzemeler için konsol (cantilever) raf teklifi alın. Kullanım alanları ve fiyatı belirleyen etkenler.",
    eyebrow: "Konsol raf teklifi",
    h1: "Konsol (cantilever) raf için",
    h1Highlight: "birden fazla teklif alın",
    intro:
      "Konsol (cantilever) raflar; boru, profil, kereste, levha ve sac gibi uzun ya da hacimli malzemeleri, ön tarafta dikme engeli olmadan depolamak için tasarlanır.",
    bullets: ["Ücretsiz", "Bağlayıcı değil", "İç ve dış mekân", "Türkiye geneli"],
    sections: [
      {
        h: "Nerelerde kullanılır?",
        items: [
          "Demir-çelik ve metal profil depoları",
          "Kereste, PVC ve alüminyum profil depolama",
          "Yapı market ve inşaat malzemesi depoları",
        ],
      },
      {
        h: "Fiyatı neler belirler?",
        items: [
          "Kol uzunluğu ve kol başına taşıma kapasitesi",
          "Tek taraflı veya çift taraflı yapı",
          "Yükseklik ve kat sayısı",
          "İç veya dış mekân kullanımı (dış mekân için galvaniz kaplama)",
        ],
      },
    ],
    faqs: [
      {
        q: "Konsol raf açık alanda kullanılabilir mi?",
        a: "Evet. Dış mekân için genellikle sıcak daldırma galvaniz kaplamalı ve gerekirse çatılı modeller tercih edilir.",
      },
    ],
  },
];

export const OTOMASYON_PAGES: TopicPage[] = [
  {
    slug: "malzeme-tedariki",
    short: "Otomasyon malzemesi",
    preset: "malzeme",
    title: "Otomasyon Malzemesi Teklifi Al · PLC, Sürücü, Şalt",
    description:
      "PLC, HMI, sürücü, kontaktör ve şalt malzemeleri için malzeme listenizi yükleyin; birden fazla tedarikçiden fiyat ve teslim süresi karşılaştırmalı teklif alın.",
    eyebrow: "Malzeme tedariki teklifi",
    h1: "Otomasyon ve elektrik malzemesi için",
    h1Highlight: "karşılaştırmalı teklif alın",
    intro:
      "PLC, HMI, sürücü (inverter), kontaktör, termik, sigorta, sensör ve şalt malzemeleri için malzeme listenizi yükleyin. Schneider Electric, Siemens, ABB, Omron, Mitsubishi gibi markaların ürünleri ve muadilleri için teklif alabilirsiniz.",
    bullets: ["Ücretsiz", "Excel / PDF liste yükleme", "Muadil ürün seçeneği", "Türkiye geneli"],
    sections: [
      {
        h: "Teklifleri karşılaştırırken nelere bakmalı?",
        items: [
          "Birim fiyat kadar teslim süresi ve stok durumu",
          "Orijinal ürün ve yetkili distribütör garantisi",
          "Muadil öneriliyorsa teknik eşdeğerlik",
          "Nakliye ve ödeme koşulları",
        ],
      },
      {
        h: "Daha hızlı ve doğru teklif için",
        items: [
          "Ürün kodlarını üreticinin katalog koduyla eksiksiz yazın",
          "Adetleri ve varsa yedek ihtiyacını belirtin",
          "Muadil ürün kabul edip etmediğinizi seçin",
          "Teslim adresi ve istenen tarihi ekleyin",
        ],
      },
    ],
    faqs: [
      { q: "Excel listemi doğrudan yükleyebilir miyim?", a: "Evet. Formda Excel, PDF veya fotoğraf olarak malzeme listenizi yükleyebilir ya da ürün kodlarını yazabilirsiniz." },
      {
        q: "Muadil ürün ne demek?",
        a: "Aynı teknik özellikleri karşılayan başka marka üründür. Muadil kabul ederseniz genellikle daha uygun fiyat ve daha kısa teslim süresi seçenekleri çıkar; son kararı teknik ekibinizle verin.",
      },
    ],
  },
  {
    slug: "elektrik-panosu",
    short: "Elektrik panosu imalatı",
    preset: "pano",
    title: "Elektrik Panosu İmalatı Teklifi Al · MCC, Dağıtım Panosu",
    description:
      "Dağıtım, kompanzasyon, motor kumanda (MCC) ve otomasyon panoları için projenizi yükleyin; pano imalatçılarından karşılaştırmalı teklif alın.",
    eyebrow: "Pano imalatı teklifi",
    h1: "Elektrik panosu imalatı için",
    h1Highlight: "birden fazla teklif alın",
    intro:
      "Dağıtım, kompanzasyon, motor kumanda (MCC) ve otomasyon panoları için projenizi veya tek hat şemanızı yükleyin; pano imalatçılarından karşılaştırmalı teklif alın.",
    bullets: ["Ücretsiz", "Proje / şema yükleme", "Marka tercihi", "Türkiye geneli"],
    sections: [
      {
        h: "Teklif isterken hazırlamanız gerekenler",
        items: [
          "Tek hat şeması veya elektrik projesi",
          "Malzeme marka tercihi",
          "IP koruma sınıfı ve pano ölçü kısıtları",
          "Test, montaj ve devreye alma ihtiyacı",
        ],
      },
      {
        h: "Standartlar ve testler",
        p: "Alçak gerilim panolarında TS EN 61439 serisi standartlar esas alınır. Teklif aldığınız imalatçıya tasarım doğrulaması ve rutin test raporlarını sorun.",
      },
    ],
    faqs: [
      {
        q: "Projem yok, yine de teklif alabilir miyim?",
        a: "Evet. İhtiyacınızı anlatın; uzmanımız sizi arayıp gerekli bilgileri netleştirir. Bazı firmalar proje hizmeti de verir.",
      },
    ],
  },
  {
    slug: "otomasyon-projesi",
    short: "Otomasyon projesi",
    preset: "proje",
    title: "Otomasyon Projesi Teklifi Al · PLC, HMI, SCADA",
    description:
      "Makine ve üretim hattı otomasyonu, PLC/HMI/SCADA yazılımı ve eski sistemlerin modernizasyonu için otomasyon firmalarından teklif alın.",
    eyebrow: "Otomasyon projesi teklifi",
    h1: "Otomasyon projeniz için",
    h1Highlight: "doğru firmayı bulun",
    intro:
      "Yeni bir makine veya üretim hattı otomasyonu, mevcut sistemin revizyonu ya da PLC, HMI ve SCADA yazılımı için otomasyon firmalarından karşılaştırmalı teklif alın.",
    bullets: ["Ücretsiz", "Bağlayıcı değil", "Proje dokümanı yükleme", "Türkiye geneli"],
    sections: [
      {
        h: "Hangi işler için teklif alabilirsiniz?",
        items: [
          "PLC ve HMI yazılımı",
          "SCADA ve üretim verisi toplama",
          "Eski PLC ve sürücülerin yeni nesil ürünlerle değiştirilmesi (modernizasyon)",
          "Devreye alma ve operatör eğitimi",
        ],
      },
      {
        h: "Teklif isterken hazırlamanız gerekenler",
        items: [
          "Proses veya makine tanımı ve mevcut ekipman listesi",
          "Kullanılan ya da tercih edilen PLC markası",
          "Elektrik projesi ve giriş/çıkış (I/O) listesi",
          "Hedef tarih",
        ],
      },
    ],
    faqs: [
      {
        q: "Eski bir PLC sistemini yenisiyle değiştirmek mümkün mü?",
        a: "Evet, eski sistemlerin yeni nesil PLC'lere taşınması yaygın bir hizmettir. Mevcut programın yedeği ve elektrik projesi süreci hızlandırır.",
      },
    ],
  },
];

/** Ana kategori sayfalarının (depo rafı, otomasyon) altındaki rehber içerik. */
export const CATEGORY_GUIDES = {
  raf: {
    sections: [
      {
        h: "Depo rafı fiyatları neye göre değişir?",
        p: "Depo rafı fiyatı; raf tipine, depolanacak yükün ağırlığına, raf yüksekliğine, palet pozisyonu sayısına, montaj ve nakliyeye göre değişir. Çelik fiyatları da teklifleri etkiler. Bu yüzden doğru fiyatı görmenin en sağlıklı yolu, aynı bilgilerle birden fazla firmadan teklif almaktır.",
      },
      {
        h: "Teklif isterken hazırlamanız gerekenler",
        items: [
          "Depo ölçüleri ve kullanılabilir tavan yüksekliği",
          "Ürünlerinizi nasıl depoladığınız (palet, koli, uzun malzeme)",
          "En ağır palet ya da yükün ağırlığı",
          "Kullandığınız forklift veya istif makinesi",
          "Montaj isteyip istemediğiniz ve hedef tarih",
        ],
      },
    ] as Section[],
    faqs: [
      {
        q: "Depo rafı teklifi ne kadar sürede gelir?",
        a: "Talebinizi aldıktan sonra uzmanımız en geç 1 iş günü içinde sizi arar. Firmalar genellikle keşif veya ölçü netleştirmesinden sonra teklif verir.",
      },
      {
        q: "Hangi raf tipi bana uygun?",
        a: "Farklı ürünleri paletle depoluyorsanız palet rafı, aynı üründen çok sayıda paletiniz varsa drive-in, alanınızı yukarı doğru büyütmek istiyorsanız mezanin, koli ve parça için hafif/orta yük rafı, uzun malzeme için konsol raf uygundur. Emin değilseniz formda “Emin değilim”i seçin.",
      },
    ] as Faq[],
  },
  otomasyon: {
    sections: [
      {
        h: "Malzeme listesiyle teklif almak neden daha hızlı?",
        p: "Ürün kodları ve adetleri net olan bir liste, tedarikçilerin stok ve fiyat kontrolünü dakikalar içinde yapmasını sağlar. Listeyi Excel olarak yüklemeniz, aynı bilgiyi her firmaya ayrı ayrı göndermenizden çok daha hızlıdır.",
      },
    ] as Section[],
    faqs: [
      {
        q: "Hangi markalar için teklif alabilirim?",
        a: "Schneider Electric, Siemens, ABB, Omron, Mitsubishi gibi yaygın markaların ürünleri ve muadilleri için teklif alabilirsiniz. Formda marka tercihinizi ve muadil kabul edip etmediğinizi belirtin.",
      },
      {
        q: "Küçük siparişler için de teklif alabilir miyim?",
        a: "Evet. Listenizi yükleyin; uygun tedarikçilerle eşleştiririz.",
      },
    ] as Faq[],
  },
};

export function findRafPage(slug: string) {
  return RAF_PAGES.find((p) => p.slug === slug) ?? null;
}

export function findOtomasyonPage(slug: string) {
  return OTOMASYON_PAGES.find((p) => p.slug === slug) ?? null;
}
