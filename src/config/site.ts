/**
 * Site genel ayarları. Değerler ortam değişkenlerinden (.env) okunur;
 * boş bırakılanlar için aşağıdaki varsayılanlar kullanılır.
 * NEXT_PUBLIC_ ile başlayanlar derleme (build) sırasında okunur.
 */
export const site = {
  name: "Teklifim Var",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://teklifimvar.com").replace(/\/$/, ""),
  description:
    "Depo rafı ve endüstriyel otomasyon ihtiyaçlarınız için tek formla, doğrulanmış firmalardan karşılaştırmalı teklif alın. Ücretsiz ve bağlayıcı değil.",
  /** Görünen telefon, ör. "0850 123 45 67". Boşsa gösterilmez. */
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  /** WhatsApp numarası, ülke koduyla ve boşluksuz: 905321234567. Boşsa WhatsApp butonu gösterilmez. */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@teklifimvar.com",
  /** KVKK metnindeki veri sorumlusu bilgileri. Yayına almadan önce doldurun. */
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? "[Şirket unvanı]",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "[Şirket adresi]",
  /** Bir talebin en fazla kaç firmaya iletileceği (sitede vaat edilir). */
  maxSuppliersPerLead: 3,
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
    legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME || site.legalName,
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || site.address,
    taxOffice: process.env.BILLING_TAX_OFFICE ?? "",
    taxNo: process.env.BILLING_TAX_NO ?? "",
    iban: process.env.BILLING_IBAN ?? "",
    vatRate: Number(process.env.KDV_ORANI ?? 20),
  };
}
