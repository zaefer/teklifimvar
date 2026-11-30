/**
 * Site genel ayarları. Değerler ortam değişkenlerinden (.env) okunur;
 * boş bırakılanlar için aşağıdaki varsayılanlar kullanılır.
 * NEXT_PUBLIC_ ile başlayanlar derleme (build) sırasında okunur.
 */
export const site = {
  name: "Sana Teklifim Var",
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://sanateklifimvar.com").replace(/\/$/, ""),
  description:
    "Depo rafı ve endüstriyel otomasyon ihtiyaçlarınız için tek formla, doğrulanmış firmalardan karşılaştırmalı teklif alın. Ücretsiz ve bağlayıcı değil.",
  /** Görünen telefon, ör. "0850 123 45 67". Boşsa gösterilmez. */
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  /** WhatsApp numarası, ülke koduyla ve boşluksuz: 905321234567. Boşsa WhatsApp butonu gösterilmez. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@sanateklifimvar.com",
  /**
   * İşletmeci (künye) bilgileri: sitenin alt bilgisinde, KVKK metninde ve kullanım koşullarında görünür.
   * 5651 ve 6563 sayılı kanunlar gereği sitede bulunmalıdır. Hostinger ortam değişkenlerinden doldurun.
   */
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? "",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "",
  taxNo: process.env.NEXT_PUBLIC_COMPANY_TAX_NO ?? "",
  taxOffice: process.env.NEXT_PUBLIC_COMPANY_TAX_OFFICE ?? "",
  /** MERSİS numarası: yalnızca ticaret siciline kayıtlı işletmelerde vardır; yoksa boş bırakın. */
  mersis: process.env.NEXT_PUBLIC_COMPANY_MERSIS ?? "",
  /** Bir talebin en fazla kaç firmaya iletileceği (sitede vaat edilir). */
  maxSuppliersPerLead: 3,
  /** Kullanım Koşulları'nın sürümü: metin değiştiğinde güncelleyin (müşteri onay kayıtlarında saklanır). */
  termsVersion: "2026-11-30",
  /** Tedarikçi Koşulları'nın sürümü: metin değiştiğinde güncelleyin (onay kayıtlarında saklanır). */
  supplierTermsVersion: "2026-11-30",
  /** Talep sonrası geri dönüş sözü. */
  callbackPromise: "en geç 1 iş günü içinde",
};

export const analytics = {
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  adsId: process.env.NEXT_PUBLIC_GADS_ID ?? "",
  adsConversionLabel: process.env.NEXT_PUBLIC_GADS_CONVERSION_LABEL ?? "",
};

/**
 * Firmalara gönderilen aylık ekstrede görünen fatura bilgileri (yalnızca panelde kullanılır,
 * sunucu çalışırken okunur; değiştirince yeniden derleme gerekmez).
 */
export function billing() {
  return {
    legalName: site.legalName || "[Şirket unvanı]",
    address: site.address || "[Şirket adresi]",
    taxOffice: process.env.BILLING_TAX_OFFICE || site.taxOffice,
    taxNo: process.env.BILLING_TAX_NO || site.taxNo,
    iban: process.env.BILLING_IBAN ?? "",
    vatRate: Number(process.env.KDV_ORANI?.trim() || 20),
  };
}

/** Metinlerde kullanılacak işletmeci adı ve adresi (boşsa yer tutucu). */
export const operator = {
  name: site.legalName || "[Şirket unvanı]",
  address: site.address || "[Şirket adresi]",
};
