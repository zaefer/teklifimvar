import { site } from "./site";

/**
 * Firmalara sunulan paketler ve koşullar. Firma sunum sayfası (/firma-sunumu) ve
 * yazdırılabilir anlaşma bu değerleri kullanır. Tutarlar KDV hariç TL'dir.
 *
 * Her firmanın gerçek ücretleri panelde, firmanın sayfasında ayrıca girilir;
 * buradakiler sunumda gösterilen liste fiyatlarıdır.
 */
export const pricing = {
  /** Firma sunum sayfasının adresi (Google'da listelenmez, bağlantıyla açılır). */
  pitchPath: "/firma-sunumu",
  /** Sunum sayfasında fiyatlar gösterilsin mi? false yapılırsa "fiyatlar görüşmede" yazar. */
  showPrices: true,
  /** Üyelikli paketin aylık ücreti. */
  membershipFee: 1000,
  /** Deneme için ücretsiz talep sayısı. */
  freeTrialLeads: 3,
  /** Firmanın geçersiz talebi bildirme süresi (iş günü). */
  disputeDays: 3,
  /** Firmanın müşteriyi arama süresi (saat). */
  callWithinHours: 24,
  /** Fesih için önceden bildirim süresi (gün). */
  noticeDays: 30,
  categories: {
    raf: { standard: 900, big: 1500, member: 600, memberBig: 1000 },
    otomasyon: { standard: 500, big: 900, member: 350, memberBig: 650 },
  },
} as const;

export function pitchUrl(): string {
  return `${site.url}${pricing.pitchPath}`;
}

/** Firmaya WhatsApp'tan gönderilecek kısa tanıtım mesajı. */
export function pitchMessage(contactName?: string | null): string {
  return [
    contactName ? `Merhaba ${contactName},` : "Merhaba,",
    "",
    `${site.name} olarak depo rafı ve otomasyon ihtiyacı olan işletmelerin teklif taleplerini topluyoruz. Bölgenize ve alanınıza uygun talepleri size iletebiliriz:`,
    "• Sadece gerçek talep için ödersiniz; sahte veya ulaşılamayan talep ücretsiz.",
    "• Talep; ölçü, fotoğraf, şehir ve zamanlamayla hazır gelir.",
    `• Bir talep en fazla ${site.maxSuppliersPerLead} firmaya gider.`,
    `• İlk ${pricing.freeTrialLeads} talep ücretsiz.`,
    "",
    `Ayrıntılar ve paketler: ${pitchUrl()}`,
  ].join("\n");
}
