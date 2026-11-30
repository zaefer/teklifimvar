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
  /** Diğer dildeki karşılığının adresi (slug) */
  pair: string;
};

export const RAF_PAGES: TopicPage[] = [
  {
    slug: "palet-rafi",
    pair: "pallet-racking",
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
    pair: "drive-in-racking",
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
    pair: "mezzanine-floors",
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
    pair: "light-duty-shelving",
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
    pair: "cantilever-racking",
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
    pair: "components-supply",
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
    pair: "control-panels",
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
        a: "Evet. İhtiyacınızı anlatın; talebinizi ilettiğimiz firmalar sizi arayıp gerekli bilgileri netleştirir. Bazı firmalar proje hizmeti de verir.",
      },
    ],
  },
  {
    slug: "otomasyon-projesi",
    pair: "automation-projects",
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
        a: "Talebiniz en geç 24 saat içinde uygun firmalara iletilir ve firmalar sizinle doğrudan iletişime geçer. Teklif genellikle keşif veya ölçü netleştirmesinden sonra gelir.",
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

/* ------------------------------------------------------------------ */
/* English                                                             */
/* ------------------------------------------------------------------ */

export const RAF_PAGES_EN: TopicPage[] = [
  {
    slug: "pallet-racking",
    pair: "palet-rafi",
    short: "Pallet racking",
    preset: "palet",
    title: "Pallet Racking Quotes in Türkiye · Selective Racking",
    description:
      "Get free quotes for selective pallet racking from multiple suppliers in Türkiye with one form. What drives the price, what to prepare and safety standards.",
    eyebrow: "Pallet racking quotes",
    h1: "Pallet racking:",
    h1Highlight: "compare multiple quotes",
    intro:
      "Selective pallet racking gives direct forklift access to every pallet and is the most widely used racking system in warehouses. It is a flexible, cost-effective solution for businesses storing many different products on pallets.",
    bullets: ["Free", "Non-binding", "With or without installation", "Across Türkiye"],
    sections: [
      {
        h: "Who is pallet racking for?",
        items: [
          "Logistics and production warehouses storing many different SKUs on pallets",
          "Operations that need fast, individual access to every pallet",
          "Warehouses operating forklifts or reach trucks",
        ],
      },
      {
        h: "What determines the price of pallet racking?",
        items: [
          "Number of pallet positions and beam levels",
          "Load per pallet, which determines upright and beam profiles",
          "Racking height and aisle width",
          "Handling equipment used (forklift, reach truck)",
          "Installation, transport and floor anchoring",
          "Structural design for the seismic zone of your site",
        ],
      },
      {
        h: "What to prepare before requesting a quote",
        items: [
          "Warehouse dimensions: width, length and usable clear height",
          "Pallet size (Euro 80×120 or 100×120) and the weight of your heaviest pallet",
          "Forklift type and maximum lift height",
          "Target number of pallet positions",
          "A layout plan or photos, if available",
        ],
      },
      {
        h: "Safety and standards",
        p: "Pallet racking should carry load signs showing its capacity and be inspected regularly. In Europe, EN 15512 covers the structural design of adjustable pallet racking and EN 15635 covers its use and maintenance; in seismic regions, seismic design (EN 16681) is also important. Ask suppliers whether they provide structural calculations and a post-installation inspection.",
      },
    ],
    faqs: [
      {
        q: "How many levels can pallet racking have?",
        a: "It depends on the clear height, pallet height and your forklift's lift height. Suppliers will propose the most efficient layout for your dimensions.",
      },
      {
        q: "Is used pallet racking a good idea?",
        a: "It can be, but uprights and beams must be checked for dents, bends and component compatibility. You can tick the option to receive quotes for used racking in the form.",
      },
      {
        q: "How long does installation take?",
        a: "It depends on the size of the project: a few days for small warehouses, a few weeks for large projects. The supplier will confirm the timeline after the site survey.",
      },
    ],
  },
  {
    slug: "drive-in-racking",
    pair: "drive-in-raf",
    short: "Drive-in racking",
    preset: "drive-in",
    title: "Drive-in Racking Quotes in Türkiye · High-Density Storage",
    description:
      "Get free quotes for drive-in racking from multiple suppliers in Türkiye. How drive-in compares with pallet racking, who it suits and what drives the price.",
    eyebrow: "Drive-in racking quotes",
    h1: "Drive-in racking:",
    h1Highlight: "compare multiple quotes",
    intro:
      "In drive-in racking, the forklift drives into the racking lanes and places pallets on rails. It is one of the highest-density solutions for storing many pallets of the same product in limited space.",
    bullets: ["Free", "Non-binding", "Cold-store options", "Across Türkiye"],
    sections: [
      {
        h: "Who is drive-in racking for?",
        items: [
          "Businesses storing few SKUs in large quantities (e.g. beverages, food)",
          "Facilities where space is expensive, such as cold stores",
          "Products that come in and go out in batches",
        ],
      },
      {
        h: "Things to consider",
        items: [
          "Drive-in usually works last-in, first-out (LIFO); if you need first-in, first-out (FIFO), consider a drive-through design",
          "Pallet quality and consistent dimensions are important",
          "Forklift operators must be able to work inside the racking",
        ],
      },
      {
        h: "What determines the price?",
        items: [
          "Lane depth (pallets per lane) and number of levels",
          "Pallet weight",
          "Environmental conditions such as cold storage, and a suitable surface finish",
          "Installation and floor anchoring",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between drive-in and pallet racking?",
        a: "Pallet racking gives direct access to every pallet. Drive-in stores many pallets of the same product more densely in less space, but you cannot access each pallet individually.",
      },
      {
        q: "Can drive-in racking be used in cold stores?",
        a: "Yes, drive-in systems are common in cold stores. Mention the environmental conditions and the surface finish you need when requesting a quote.",
      },
    ],
  },
  {
    slug: "mezzanine-floors",
    pair: "mezanin-kat",
    short: "Mezzanine floors",
    preset: "mezanin",
    title: "Mezzanine Floor Quotes in Türkiye · Steel Mezzanines",
    description:
      "Get free quotes for steel mezzanine floors from multiple suppliers in Türkiye. Typical uses, what drives the price and what to prepare.",
    eyebrow: "Mezzanine floor quotes",
    h1: "Mezzanine floors:",
    h1Highlight: "compare multiple quotes",
    intro:
      "A steel mezzanine floor adds a second level above your existing warehouse or production area. If your ceiling is high enough, you can significantly increase your usable area without a new building.",
    bullets: ["Free", "Non-binding", "Site survey available", "Across Türkiye"],
    sections: [
      {
        h: "Where are mezzanine floors used?",
        items: ["Storage areas with racking (rack-supported mezzanines)", "Offices, locker rooms or packing areas", "Additional storage above production lines"],
      },
      {
        h: "What determines the price of a mezzanine?",
        items: [
          "Floor area (m²) and load capacity per square metre",
          "Decking type: steel plate, grating or timber",
          "Stairs, handrails, pallet gates and fire requirements",
          "Column loads transferred to the floor and the condition of the slab",
        ],
      },
      {
        h: "What to prepare before requesting a quote",
        items: [
          "Dimensions and ceiling height of the area",
          "What the mezzanine will be used for (storage, office, production)",
          "The load it needs to carry",
          "How goods will be moved up (forklift, goods lift, by hand)",
        ],
      },
      {
        h: "Design and permits",
        p: "Depending on its use and size, a mezzanine may be considered a structure. Ask suppliers about structural calculations and any permits required.",
      },
    ],
    faqs: [
      {
        q: "How much ceiling height does a mezzanine need?",
        a: "You need comfortable working height both below and above; good results are usually achieved with a clear height of 5 metres or more. Suppliers will make the final assessment during the site survey.",
      },
      { q: "Can a mezzanine be dismantled and relocated?", a: "Bolted steel mezzanines can usually be dismantled and reassembled in another location." },
    ],
  },
  {
    slug: "light-duty-shelving",
    pair: "hafif-yuk-rafi",
    short: "Light & medium-duty shelving",
    preset: "hafif-orta",
    title: "Light & Medium-Duty Shelving Quotes · Storage and Archive",
    description: "Get quotes for light and medium-duty shelving for boxes, spare parts and archives. Typical uses, what drives the price and FAQs.",
    eyebrow: "Shelving quotes",
    h1: "Light & medium-duty shelving:",
    h1Highlight: "compare quotes",
    intro:
      "Light and medium-duty shelving is used for hand-loaded goods such as boxes, cartons, spare parts and archives. Boltless models are quick to assemble and shelf levels are easy to adjust.",
    bullets: ["Free", "Non-binding", "With or without installation", "Across Türkiye"],
    sections: [
      {
        h: "Where is it used?",
        items: ["E-commerce and order-picking areas", "Spare parts and materials stores", "Archive rooms", "Retail back-of-house storage"],
      },
      {
        h: "What determines the price?",
        items: ["Shelf width, depth and height", "Load capacity per shelf", "Number of levels and bays", "Material and finish (painted, galvanised)", "Installation"],
      },
    ],
    faqs: [
      {
        q: "How much weight can light-duty shelving hold?",
        a: "It depends on the model; the capacity per shelf level is stated in the manufacturer's data sheet. Describe your needs in the form and a suitable model will be proposed.",
      },
      { q: "Can I assemble it myself?", a: "Most boltless models can be assembled with simple tools. You can also ask for quotes that include installation." },
    ],
  },
  {
    slug: "cantilever-racking",
    pair: "konsol-raf",
    short: "Cantilever racking",
    preset: "konsol",
    title: "Cantilever Racking Quotes in Türkiye · Long Goods Storage",
    description: "Get quotes for cantilever racking for pipes, profiles, timber and sheet materials. Typical uses and what drives the price.",
    eyebrow: "Cantilever racking quotes",
    h1: "Cantilever racking:",
    h1Highlight: "compare multiple quotes",
    intro:
      "Cantilever racking is designed to store long or bulky materials such as pipes, profiles, timber, boards and sheet metal, with no uprights obstructing the front.",
    bullets: ["Free", "Non-binding", "Indoor and outdoor", "Across Türkiye"],
    sections: [
      {
        h: "Where is it used?",
        items: ["Steel and metal profile stockholders", "Timber, PVC and aluminium profile storage", "Builders' merchants and construction material yards"],
      },
      {
        h: "What determines the price?",
        items: ["Arm length and capacity per arm", "Single-sided or double-sided design", "Height and number of levels", "Indoor or outdoor use (hot-dip galvanised for outdoors)"],
      },
    ],
    faqs: [
      {
        q: "Can cantilever racking be used outdoors?",
        a: "Yes. For outdoor use, hot-dip galvanised models are usually preferred, with a roof if needed.",
      },
    ],
  },
];

export const OTOMASYON_PAGES_EN: TopicPage[] = [
  {
    slug: "components-supply",
    pair: "malzeme-tedariki",
    short: "Automation components",
    preset: "malzeme",
    title: "Automation Components Quotes · PLC, Drives, Switchgear",
    description:
      "Upload your bill of materials for PLCs, HMIs, drives, contactors and switchgear and compare prices and lead times from multiple suppliers in Türkiye.",
    eyebrow: "Components supply quotes",
    h1: "Automation & electrical components:",
    h1Highlight: "compare quotes",
    intro:
      "Upload your bill of materials for PLCs, HMIs, drives (inverters), contactors, overload relays, circuit breakers, sensors and switchgear. You can get quotes for brands such as Schneider Electric, Siemens, ABB, Omron and Mitsubishi, or their equivalents.",
    bullets: ["Free", "Excel / PDF list upload", "Equivalent product option", "Across Türkiye"],
    sections: [
      {
        h: "What to compare besides price",
        items: [
          "Lead time and stock availability, not just unit price",
          "Genuine products and authorised distributor warranty",
          "Technical equivalence if alternatives are offered",
          "Shipping and payment terms",
        ],
      },
      {
        h: "For faster, more accurate quotes",
        items: [
          "Write part numbers exactly as in the manufacturer's catalogue",
          "Include quantities and any spares you need",
          "State whether equivalent products are acceptable",
          "Add the delivery address and required date",
        ],
      },
    ],
    faqs: [
      { q: "Can I upload my Excel list directly?", a: "Yes. You can upload your parts list as an Excel, PDF or photo, or type part numbers into the form." },
      {
        q: "What does an equivalent product mean?",
        a: "A product from another brand that meets the same technical specifications. Accepting equivalents usually brings better prices and shorter lead times; make the final decision with your engineering team.",
      },
    ],
  },
  {
    slug: "control-panels",
    pair: "elektrik-panosu",
    short: "Control panel manufacturing",
    preset: "pano",
    title: "Control Panel Manufacturing Quotes · MCC, Distribution Boards",
    description:
      "Upload your design for distribution boards, power factor correction, motor control (MCC) and automation panels, and compare quotes from panel builders in Türkiye.",
    eyebrow: "Panel manufacturing quotes",
    h1: "Control panel manufacturing:",
    h1Highlight: "compare multiple quotes",
    intro:
      "Upload your design or single-line diagram for distribution boards, power factor correction panels, motor control centres (MCC) and automation panels, and compare quotes from panel builders.",
    bullets: ["Free", "Design / diagram upload", "Brand preference", "Across Türkiye"],
    sections: [
      {
        h: "What to prepare before requesting a quote",
        items: [
          "Single-line diagram or electrical design",
          "Preferred component brands",
          "IP rating and any enclosure size constraints",
          "Testing, installation and commissioning requirements",
        ],
      },
      {
        h: "Standards and testing",
        p: "Low-voltage switchgear and controlgear assemblies are built to the IEC 61439 (TS EN 61439) series of standards. Ask panel builders for design verification and routine test reports.",
      },
    ],
    faqs: [
      {
        q: "I don't have a design yet. Can I still get quotes?",
        a: "Yes. Describe what you need; the suppliers we forward your request to will call you to clarify the details. Some suppliers also offer design services.",
      },
    ],
  },
  {
    slug: "automation-projects",
    pair: "otomasyon-projesi",
    short: "Automation projects",
    preset: "proje",
    title: "Automation Project Quotes in Türkiye · PLC, HMI, SCADA",
    description:
      "Get quotes from automation companies in Türkiye for machine and production line automation, PLC/HMI/SCADA software and legacy system upgrades.",
    eyebrow: "Automation project quotes",
    h1: "Your automation project:",
    h1Highlight: "find the right integrator",
    intro:
      "Compare quotes from automation companies for new machine or production line automation, retrofits of existing systems, or PLC, HMI and SCADA software.",
    bullets: ["Free", "Non-binding", "Project document upload", "Across Türkiye"],
    sections: [
      {
        h: "What can you get quotes for?",
        items: [
          "PLC and HMI programming",
          "SCADA and production data collection",
          "Replacing legacy PLCs and drives with current-generation products (migration)",
          "Commissioning and operator training",
        ],
      },
      {
        h: "What to prepare before requesting a quote",
        items: [
          "Process or machine description and existing equipment list",
          "PLC brand used or preferred",
          "Electrical drawings and I/O list",
          "Target date",
        ],
      },
    ],
    faqs: [
      {
        q: "Can an old PLC system be replaced with a new one?",
        a: "Yes, migrating legacy systems to current-generation PLCs is a common service. A backup of the existing program and the electrical drawings speed up the process.",
      },
    ],
  },
];

export const CATEGORY_GUIDES_EN: typeof CATEGORY_GUIDES = {
  raf: {
    sections: [
      {
        h: "What drives warehouse racking prices?",
        p: "Racking prices depend on the racking type, the weight of the load, racking height, the number of pallet positions, installation and transport. Steel prices also affect quotes. That is why the most reliable way to see the right price is to collect quotes from several suppliers based on the same information.",
      },
      {
        h: "What to prepare before requesting a quote",
        items: [
          "Warehouse dimensions and usable clear height",
          "How you store your goods (pallets, boxes, long materials)",
          "Weight of your heaviest pallet or load",
          "The forklift or stacker you use",
          "Whether you need installation, and your target date",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly will I receive racking quotes?",
        a: "Your request is forwarded to suitable suppliers within 24 hours and they contact you directly. Quotes usually follow a site survey or once the dimensions are confirmed.",
      },
      {
        q: "Which racking type is right for me?",
        a: "Pallet racking if you store many different products on pallets, drive-in if you have many pallets of the same product, a mezzanine to expand upwards, light/medium-duty shelving for boxes and parts, and cantilever racking for long materials. If you're unsure, choose “Not sure” in the form.",
      },
    ],
  },
  otomasyon: {
    sections: [
      {
        h: "Why is a parts list the fastest way to get quotes?",
        p: "A list with clear part numbers and quantities lets suppliers check stock and pricing within minutes. Uploading your list as an Excel file is much faster than sending the same information to each supplier separately.",
      },
    ],
    faqs: [
      {
        q: "Which brands can I get quotes for?",
        a: "Common brands such as Schneider Electric, Siemens, ABB, Omron and Mitsubishi, and their equivalents. State your brand preference and whether equivalents are acceptable in the form.",
      },
      { q: "Can I get quotes for small orders too?", a: "Yes. Upload your list and we'll match you with suitable suppliers." },
    ],
  },
};

/* ------------------------------------------------------------------ */

type Cat = "raf" | "otomasyon";
type L = "tr" | "en";

export function topicsFor(lang: L, category: Cat): TopicPage[] {
  if (category === "raf") return lang === "en" ? RAF_PAGES_EN : RAF_PAGES;
  return lang === "en" ? OTOMASYON_PAGES_EN : OTOMASYON_PAGES;
}

export function findTopic(lang: L, category: Cat, slug: string): TopicPage | null {
  return topicsFor(lang, category).find((p) => p.slug === slug) ?? null;
}

export function guideFor(lang: L, category: Cat) {
  return (lang === "en" ? CATEGORY_GUIDES_EN : CATEGORY_GUIDES)[category];
}

/** Eski adlar (geriye dönük uyumluluk). */
export function findRafPage(slug: string) {
  return findTopic("tr", "raf", slug);
}
export function findOtomasyonPage(slug: string) {
  return findTopic("tr", "otomasyon", slug);
}
