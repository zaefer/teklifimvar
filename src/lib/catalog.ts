/** Kategoriler, form seçenekleri ve etiketler. Hem sitede hem panelde kullanılır. */
import { PRODUCTS } from "./products";

export const CATEGORIES = {
  raf: { label: "Depo Rafı", labelEn: "Warehouse Racking", short: "Raf", path: "/depo-rafi" },
  otomasyon: { label: "Otomasyon & Elektrik", labelEn: "Automation & Electrical", short: "Otomasyon", path: "/otomasyon" },
  /** Ürünler vitrinindeki ürünler için teklif talepleri (yalnızca Türkçe sitede). */
  urun: { label: "Ürün talebi", labelEn: "Product request", short: "Ürün", path: "/urunler" },
} as const;

export function categoryLabel(key: CategoryKey, lang: "tr" | "en" = "tr"): string {
  return lang === "en" ? CATEGORIES[key].labelEn : CATEGORIES[key].label;
}

export type CategoryKey = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[];

/** Kendi tanıtım / form sayfası olan kategoriler (iki dilli). Ürün talepleri /urunler vitrininden gelir. */
export type LandingCategory = "raf" | "otomasyon";
export const LANDING_CATEGORIES: LandingCategory[] = ["raf", "otomasyon"];
export function isLandingCategory(v: unknown): v is LandingCategory {
  return v === "raf" || v === "otomasyon";
}

export function isCategory(v: unknown): v is CategoryKey {
  return typeof v === "string" && v in CATEGORIES;
}

export const LEAD_STATUSES = {
  yeni: { label: "Yeni", className: "bg-brand-100 text-brand-900 ring-brand-300" },
  dogrulandi: { label: "Doğrulandı", className: "bg-sky-100 text-sky-900 ring-sky-300" },
  gonderildi: { label: "Firmalara iletildi", className: "bg-violet-100 text-violet-900 ring-violet-300" },
  kazanildi: { label: "İş kapandı", className: "bg-emerald-100 text-emerald-900 ring-emerald-300" },
  sonucsuz: { label: "Sonuçsuz", className: "bg-slate-100 text-slate-700 ring-slate-300" },
  gecersiz: { label: "Geçersiz / spam", className: "bg-rose-100 text-rose-900 ring-rose-300" },
} as const;

export type LeadStatus = keyof typeof LEAD_STATUSES;
export const LEAD_STATUS_KEYS = Object.keys(LEAD_STATUSES) as LeadStatus[];

export function isLeadStatus(v: unknown): v is LeadStatus {
  return typeof v === "string" && v in LEAD_STATUSES;
}

export type Option = { value: string; label: string; hint?: string; en?: string; enHint?: string };

/** Seçeneklerin etiketlerini istenen dile çevirir (değerler aynı kalır). */
export function localize(options: Option[], lang: "tr" | "en"): Option[] {
  if (lang === "tr") return options;
  return options.map((o) => ({ value: o.value, label: o.en ?? o.label, hint: o.enHint ?? o.hint }));
}

export const RAF_TIPLERI: Option[] = [
  { value: "palet", label: "Palet rafı", hint: "Selektif, forkliftle her palete erişim", en: "Pallet racking", enHint: "Selective, forklift access to every pallet" },
  { value: "drive-in", label: "Drive-in raf", hint: "Yoğun, aynı ürünün toplu depolanması", en: "Drive-in racking", enHint: "High-density storage of the same product" },
  { value: "hafif-orta", label: "Hafif / orta yük rafı", hint: "Elle yükleme, koli ve parça", en: "Light / medium-duty shelving", enHint: "Hand-loaded boxes and parts" },
  { value: "mezanin", label: "Mezanin (asma kat)", hint: "Depo alanını yukarı doğru büyütme", en: "Mezzanine floor", enHint: "Expand your space upwards" },
  { value: "konsol", label: "Konsol (cantilever)", hint: "Profil, boru, uzun malzeme", en: "Cantilever racking", enHint: "Profiles, pipes, long materials" },
  { value: "emin-degilim", label: "Emin değilim", hint: "Firmalar yardımcı olsun", en: "Not sure", enHint: "Suppliers will advise you" },
];

export const PALET_TIPLERI: Option[] = [
  { value: "euro", label: "Euro palet (80×120)", en: "Euro pallet (80×120)" },
  { value: "endustriyel", label: "Endüstriyel palet (100×120)", en: "Industrial pallet (100×120)" },
  { value: "yok", label: "Palet kullanmıyoruz", en: "We don't use pallets" },
  { value: "diger", label: "Diğer / karışık", en: "Other / mixed" },
];

export const FORKLIFT_TIPLERI: Option[] = [
  { value: "forklift", label: "Forklift (akülü / dizel)", en: "Forklift (electric / diesel)" },
  { value: "reach-truck", label: "Reach truck", en: "Reach truck" },
  { value: "istif", label: "Transpalet / istif makinesi", en: "Pallet truck / stacker" },
  { value: "yok", label: "Yok / bilmiyorum", en: "None / not sure" },
];

export const MONTAJ_SECENEKLERI: Option[] = [
  { value: "dahil", label: "Montaj dahil olsun", en: "Including installation" },
  { value: "malzeme", label: "Sadece malzeme", en: "Materials only" },
];

export const OTOMASYON_TALEP_TURLERI: Option[] = [
  { value: "malzeme", label: "Malzeme tedariki", hint: "Ürün listesi / malzeme listesi", en: "Components supply", enHint: "Parts list / bill of materials" },
  { value: "pano", label: "Elektrik panosu imalatı", hint: "Projeye göre pano üretimi", en: "Control panel manufacturing", enHint: "Panels built to your design" },
  { value: "proje", label: "Otomasyon projesi", hint: "PLC, HMI, SCADA yazılım ve devreye alma", en: "Automation project", enHint: "PLC, HMI, SCADA software and commissioning" },
  { value: "diger", label: "Diğer", hint: "Bakım, revizyon, danışmanlık…", en: "Other", enHint: "Maintenance, retrofit, consulting…" },
];

export const MARKALAR: Option[] = [
  { value: "schneider", label: "Schneider Electric" },
  { value: "siemens", label: "Siemens" },
  { value: "abb", label: "ABB" },
  { value: "omron", label: "Omron" },
  { value: "mitsubishi", label: "Mitsubishi" },
  { value: "farketmez", label: "Fark etmez", en: "No preference" },
];

export const MUADIL_SECENEKLERI: Option[] = [
  { value: "evet", label: "Muadil marka da olur", en: "Equivalent brands are fine" },
  { value: "hayir", label: "Sadece belirttiğim marka", en: "Only the brand I specified" },
];

export const ZAMAN_SECENEKLERI: Option[] = [
  { value: "hemen", label: "Hemen (1 ay içinde)", en: "Immediately (within 1 month)" },
  { value: "1-3-ay", label: "1–3 ay içinde", en: "Within 1–3 months" },
  { value: "3-6-ay", label: "3–6 ay içinde", en: "Within 3–6 months" },
  { value: "arastirma", label: "Sadece fiyat araştırıyorum", en: "Just researching prices" },
];

export const TESLIM_SECENEKLERI: Option[] = [
  { value: "acil", label: "Acil (1 hafta içinde)", en: "Urgent (within 1 week)" },
  { value: "2-4-hafta", label: "2–4 hafta", en: "2–4 weeks" },
  { value: "1-ay", label: "1 ay ve üzeri", en: "1 month or more" },
  { value: "proje", label: "Proje aşamasında", en: "Still in project phase" },
];

export const BUTCE_SECENEKLERI: Option[] = [
  { value: "", label: "Belirtmek istemiyorum", en: "Prefer not to say" },
  { value: "0-100k", label: "100.000 TL'ye kadar", en: "Up to TRY 100,000" },
  { value: "100k-500k", label: "100.000 – 500.000 TL", en: "TRY 100,000 – 500,000" },
  { value: "500k-2m", label: "500.000 – 2.000.000 TL", en: "TRY 500,000 – 2,000,000" },
  { value: "2m+", label: "2.000.000 TL üzeri", en: "Over TRY 2,000,000" },
];

export const ILLER = [
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
  "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
  "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan",
  "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
  "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kilis", "Kırıkkale", "Kırklareli",
  "Kırşehir", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
  "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Şanlıurfa", "Siirt", "Sinop",
  "Sivas", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak",
] as const;

/** Kategoriye özel alanların panelde ve mesajlarda nasıl gösterileceği. */
type DetailField = { key: string; label: string; options?: Option[]; suffix?: string; multiline?: boolean };

/** Ürün talebi formu seçenekleri. */
export const PRODUCT_OPTIONS: Option[] = PRODUCTS.map((p) => ({ value: p.slug, label: `${p.brand} ${p.name}` }));
export const KULLANIM_SECENEKLERI: Option[] = [
  { value: "isletme", label: "İşletme / toplu alım", hint: "Kafe, otel, oto yıkama, bayi…", en: "Business / bulk", enHint: "Café, hotel, car wash, reseller…" },
  { value: "bireysel", label: "Bireysel", hint: "Kendi kullanımım veya hediye", en: "Personal", enHint: "For my own use or as a gift" },
];

export const DETAIL_FIELDS: Record<CategoryKey, DetailField[]> = {
  raf: [
    { key: "rafTipi", label: "Raf tipi", options: RAF_TIPLERI },
    { key: "depoEn", label: "Depo eni", suffix: " m" },
    { key: "depoBoy", label: "Depo boyu", suffix: " m" },
    { key: "tavan", label: "Tavan yüksekliği", suffix: " m" },
    { key: "paletTipi", label: "Palet tipi", options: PALET_TIPLERI },
    { key: "paletAgirligi", label: "Palet ağırlığı", suffix: " kg" },
    { key: "kapasite", label: "Hedef palet / göz sayısı" },
    { key: "forklift", label: "İstif ekipmanı", options: FORKLIFT_TIPLERI },
    { key: "montaj", label: "Montaj", options: MONTAJ_SECENEKLERI },
    { key: "ikinciEl", label: "İkinci el raf", options: [{ value: "evet", label: "Değerlendirebilir" }] },
  ],
  otomasyon: [
    { key: "talepTuru", label: "Talep türü", options: OTOMASYON_TALEP_TURLERI },
    { key: "markalar", label: "Marka tercihi", options: MARKALAR },
    { key: "muadil", label: "Muadil", options: MUADIL_SECENEKLERI },
    { key: "teslim", label: "Teslim beklentisi", options: TESLIM_SECENEKLERI },
    { key: "urunListesi", label: "Ürün listesi", multiline: true },
  ],
  urun: [
    { key: "urun", label: "Ürün", options: PRODUCT_OPTIONS },
    { key: "adet", label: "Adet", suffix: " adet" },
    { key: "kullanim", label: "Kullanım", options: KULLANIM_SECENEKLERI },
  ],
};

export function optionLabel(options: Option[], value: string | null | undefined): string {
  if (!value) return "";
  return options.find((o) => o.value === value)?.label ?? value;
}

/** Bir detay değerini okunabilir metne çevirir (çoklu seçimler virgülle). */
export function formatDetailValue(field: DetailField, raw: unknown): string {
  if (raw === undefined || raw === null || raw === "") return "";
  if (Array.isArray(raw)) {
    return raw.map((v) => (field.options ? optionLabel(field.options, String(v)) : String(v))).join(", ");
  }
  const v = String(raw);
  if (field.options) return optionLabel(field.options, v);
  return v + (field.suffix ?? "");
}

/** Talebin geliş kanalı (site formu veya panelden elle girilen). */
export const CHANNELS = {
  form: "Site formu",
  telefon: "Telefon",
  whatsapp: "WhatsApp",
  referans: "Referans / tanıdık",
  fuar: "Fuar / ziyaret",
  diger: "Diğer",
} as const;
export type Channel = keyof typeof CHANNELS;
export const MANUAL_CHANNELS = (Object.keys(CHANNELS) as Channel[]).filter((c) => c !== "form");
export function isChannel(v: unknown): v is Channel {
  return typeof v === "string" && v in CHANNELS;
}

/** Firmaya iletilen bir talebin ücret durumu. "iptal" olanlar faturalanmaz. */
export const SALE_STATUSES = {
  iletildi: { label: "Faturalanacak", className: "bg-brand-50 text-brand-800 ring-brand-200" },
  faturalandi: { label: "Faturalandı", className: "bg-sky-50 text-sky-800 ring-sky-200" },
  odendi: { label: "Ödendi", className: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  iptal: { label: "Ücretsiz / geçersiz", className: "bg-slate-100 text-slate-500 ring-slate-200 line-through" },
} as const;
export type SaleStatus = keyof typeof SALE_STATUSES;
export const SALE_STATUS_KEYS = Object.keys(SALE_STATUSES) as SaleStatus[];
export function isSaleStatus(v: unknown): v is SaleStatus {
  return typeof v === "string" && v in SALE_STATUSES;
}

type LeadTopicInput = { category: CategoryKey; details?: Record<string, unknown> | null };

function productLabel(l: LeadTopicInput): string | null {
  const slug = l.details?.urun;
  return typeof slug === "string" ? PRODUCT_OPTIONS.find((o) => o.value === slug)?.label ?? null : null;
}

/** Cümle içinde talebin konusu: "depo rafı", "otomasyon & elektrik" ya da ürünün adı ("KLON LatteCam"). */
export function requestTopic(l: LeadTopicInput, lang: "tr" | "en" = "tr"): string {
  if (l.category === "urun") return productLabel(l) ?? (lang === "en" ? "product" : "ürün");
  return lang === "en" ? CATEGORIES[l.category].labelEn.toLowerCase() : CATEGORIES[l.category].label.toLocaleLowerCase("tr");
}

/** Başlıklarda talebin türü: "Depo Rafı", "Otomasyon & Elektrik" ya da "Ürün (KLON LatteCam)". */
export function requestTitle(l: LeadTopicInput): string {
  if (l.category === "urun") {
    const p = productLabel(l);
    return p ? `Ürün (${p})` : "Ürün";
  }
  return CATEGORIES[l.category].label;
}
