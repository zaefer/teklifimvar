/** Kategoriler, form seçenekleri ve etiketler. Hem sitede hem panelde kullanılır. */

export const CATEGORIES = {
  raf: { label: "Depo Rafı", short: "Raf", path: "/depo-rafi" },
  otomasyon: { label: "Otomasyon & Elektrik", short: "Otomasyon", path: "/otomasyon" },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as CategoryKey[];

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

export type Option = { value: string; label: string; hint?: string };

export const RAF_TIPLERI: Option[] = [
  { value: "palet", label: "Palet rafı", hint: "Selektif, forkliftle her palete erişim" },
  { value: "drive-in", label: "Drive-in raf", hint: "Yoğun, aynı ürünün toplu depolanması" },
  { value: "hafif-orta", label: "Hafif / orta yük rafı", hint: "Elle yükleme, koli ve parça" },
  { value: "mezanin", label: "Mezanin (asma kat)", hint: "Depo alanını yukarı doğru büyütme" },
  { value: "konsol", label: "Konsol (cantilever)", hint: "Profil, boru, uzun malzeme" },
  { value: "emin-degilim", label: "Emin değilim", hint: "Birlikte netleştirelim" },
];

export const PALET_TIPLERI: Option[] = [
  { value: "euro", label: "Euro palet (80×120)" },
  { value: "endustriyel", label: "Endüstriyel palet (100×120)" },
  { value: "yok", label: "Palet kullanmıyoruz" },
  { value: "diger", label: "Diğer / karışık" },
];

export const FORKLIFT_TIPLERI: Option[] = [
  { value: "forklift", label: "Forklift (akülü / dizel)" },
  { value: "reach-truck", label: "Reach truck" },
  { value: "istif", label: "Transpalet / istif makinesi" },
  { value: "yok", label: "Yok / bilmiyorum" },
];

export const MONTAJ_SECENEKLERI: Option[] = [
  { value: "dahil", label: "Montaj dahil olsun" },
  { value: "malzeme", label: "Sadece malzeme" },
];

export const OTOMASYON_TALEP_TURLERI: Option[] = [
  { value: "malzeme", label: "Malzeme tedariki", hint: "Ürün listesi / malzeme listesi" },
  { value: "pano", label: "Elektrik panosu imalatı", hint: "Projeye göre pano üretimi" },
  { value: "proje", label: "Otomasyon projesi", hint: "PLC, HMI, SCADA yazılım ve devreye alma" },
  { value: "diger", label: "Diğer", hint: "Bakım, revizyon, danışmanlık…" },
];

export const MARKALAR: Option[] = [
  { value: "schneider", label: "Schneider Electric" },
  { value: "siemens", label: "Siemens" },
  { value: "abb", label: "ABB" },
  { value: "omron", label: "Omron" },
  { value: "mitsubishi", label: "Mitsubishi" },
  { value: "farketmez", label: "Fark etmez" },
];

export const MUADIL_SECENEKLERI: Option[] = [
  { value: "evet", label: "Muadil marka da olur" },
  { value: "hayir", label: "Sadece belirttiğim marka" },
];

export const ZAMAN_SECENEKLERI: Option[] = [
  { value: "hemen", label: "Hemen (1 ay içinde)" },
  { value: "1-3-ay", label: "1–3 ay içinde" },
  { value: "3-6-ay", label: "3–6 ay içinde" },
  { value: "arastirma", label: "Sadece fiyat araştırıyorum" },
];

export const TESLIM_SECENEKLERI: Option[] = [
  { value: "acil", label: "Acil (1 hafta içinde)" },
  { value: "2-4-hafta", label: "2–4 hafta" },
  { value: "1-ay", label: "1 ay ve üzeri" },
  { value: "proje", label: "Proje aşamasında" },
];

export const BUTCE_SECENEKLERI: Option[] = [
  { value: "", label: "Belirtmek istemiyorum" },
  { value: "0-100k", label: "100.000 TL'ye kadar" },
  { value: "100k-500k", label: "100.000 – 500.000 TL" },
  { value: "500k-2m", label: "500.000 – 2.000.000 TL" },
  { value: "2m+", label: "2.000.000 TL üzeri" },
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
