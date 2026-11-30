/**
 * Site genel ayarları. Değerler ortam değişkenlerinden (.env) okunur;
 * boş bırakılanlar için aşağıdaki varsayılanlar kullanılır.
 * NEXT_PUBLIC_ ile başlayanlar derleme (build) sırasında okunur.
 */
import { envValue } from "./env-value";

export const site = {
  name: "Sana Teklifim Var",
  url: (envValue(process.env.NEXT_PUBLIC_SITE_URL) || "https://sanateklifimvar.com").replace(/\/$/, ""),
  description:
    "Depo rafı ve endüstriyel otomasyon ihtiyaçlarınız için tek formla, doğrulanmış firmalardan karşılaştırmalı teklif alın. Ücretsiz ve bağlayıcı değil.",
  /** Görünen telefon, ör. "0850 123 45 67". Boşsa gösterilmez. */
  phone: envValue(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  /** WhatsApp numarası, ülke koduyla ve boşluksuz: 905321234567. Boşsa WhatsApp butonu gösterilmez. */
  whatsapp: (envValue(process.env.NEXT_PUBLIC_WHATSAPP)).replace(/\D/g, ""),
  email: envValue(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "info@sanateklifimvar.com",
  /**
   * İşletmeci (künye) bilgileri: sitenin alt bilgisinde, KVKK metninde ve kullanım koşullarında görünür.
   * 5651 ve 6563 sayılı kanunlar gereği sitede bulunmalıdır. Hostinger ortam değişkenlerinden doldurun.
   */
  legalName: envValue(process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME),
  address: envValue(process.env.NEXT_PUBLIC_COMPANY_ADDRESS),
  taxNo: envValue(process.env.NEXT_PUBLIC_COMPANY_TAX_NO),
  taxOffice: envValue(process.env.NEXT_PUBLIC_COMPANY_TAX_OFFICE),
  /** MERSİS numarası: yalnızca ticaret siciline kayıtlı işletmelerde vardır; yoksa boş bırakın. */
  mersis: envValue(process.env.NEXT_PUBLIC_COMPANY_MERSIS),
  /** Bir talebin en fazla kaç firmaya iletileceği (sitede vaat edilir). */
  maxSuppliersPerLead: 3,
  /** Kullanım Koşulları'nın sürümü: metin değiştiğinde güncelleyin (müşteri onay kayıtlarında saklanır). */
  termsVersion: "2026-11-30",
  /**
   * Firmaların siteden "Anlaşmalı firma olun" başvurusu yapabilmesi. Şimdilik kapalı: firmalarla doğrudan anlaşılıyor.
   * Kapalıyken menü/alt bilgi/ana sayfa bağlantıları, site haritası kaydı ve başvuru sayfaları gizlenir.
   * Açmak için true yapın.
   */
  supplierSignup: false,
  /** Tedarikçi Koşulları'nın sürümü: metin değiştiğinde güncelleyin (onay kayıtlarında saklanır). */
  supplierTermsVersion: "2026-11-30",
  /** Talebin firmalara iletilme sözü (müşteriyi firmalar arar). */
  forwardPromise: "en geç 24 saat içinde",
};

export const analytics = {
  gaId: envValue(process.env.NEXT_PUBLIC_GA_ID),
  adsId: envValue(process.env.NEXT_PUBLIC_GADS_ID),
  adsConversionLabel: envValue(process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL),
};

/**
 * Firmalara gönderilen aylık ekstrede görünen fatura bilgileri (yalnızca panelde kullanılır,
 * sunucu çalışırken okunur; değiştirince yeniden derleme gerekmez).
 */
export function billing() {
  return {
    legalName: site.legalName || "[Şirket unvanı]",
    address: site.address || "[Şirket adresi]",
    taxOffice: envValue(process.env.BILLING_TAX_OFFICE) || site.taxOffice,
    taxNo: envValue(process.env.BILLING_TAX_NO) || site.taxNo,
    iban: envValue(process.env.BILLING_IBAN),
    vatRate: vatRate(envValue(process.env.KDV_ORANI)),
  };
}

/** Metinlerde kullanılacak işletmeci adı ve adresi (boşsa yer tutucu). */
export const operator = {
  name: site.legalName || "[Şirket unvanı]",
  address: site.address || "[Şirket adresi]",
};

function vatRate(v: string): number {
  const n = Number(v.replace(",", "."));
  return v !== "" && Number.isFinite(n) && n >= 0 && n <= 100 ? n : 20;
}
