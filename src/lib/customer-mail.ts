import "server-only";
import { site } from "@/config/site";
import { pagePath } from "@/i18n/config";
import { CATEGORIES } from "./catalog";
import { feedbackToken } from "./feedback-token";
import { formatDate, formatPhone } from "./format";
import { listSalesForLead, markCustomerNotified, markFollowupSent, type Lead } from "./leads";
import { sendMail, smtpConfigured } from "./notify";

/**
 * Müşteriye giden e-postalar (müşteri e-posta bıraktıysa ve SMTP ayarlıysa):
 *  - "Talebiniz şu firmalara iletildi": müşteri arayan firmayı tanısın, telefonu açsın.
 *  - 7 gün sonra "Teklif aldınız mı?": hangi firmanın aramadığını ve hangi talebin işe döndüğünü öğrenmek için.
 */

const CATEGORY_EN = { raf: "warehouse racking", otomasyon: "automation & electrical" } as const;

async function activeSales(leadId: number) {
  return (await listSalesForLead(leadId)).filter((s) => s.status !== "iptal");
}

export function canEmailCustomer(lead: Lead): boolean {
  return Boolean(lead.email) && smtpConfigured();
}

/** "Talebiniz şu firmalara iletildi" e-postası. Gönderildiyse true döner. */
export async function notifyCustomerForwarded(lead: Lead): Promise<boolean> {
  if (!canEmailCustomer(lead)) return false;
  const sales = await activeSales(lead.id);
  if (!sales.length) return false;
  const en = lead.lang === "en";
  const firms = sales.map((s) => `• ${s.supplier_name}${s.supplier_phone ? ` · ${formatPhone(s.supplier_phone)}` : ""}`).join("\n");
  const text = en
    ? [
        `Hello ${lead.name},`,
        "",
        `Your ${CATEGORY_EN[lead.category]} request ${lead.code} has been sent to the following suppliers. They will contact you shortly and will mention that they reached you through ${site.name}.`,
        "",
        firms,
        "",
        "Compare the quotes and work with whichever supplier you prefer; you are under no obligation.",
        "If anything goes wrong, just reply to this email.",
        "",
        site.name,
        `${site.url}/en`,
      ]
    : [
        `Merhaba ${lead.name},`,
        "",
        `${lead.code} numaralı ${CATEGORIES[lead.category].label.toLocaleLowerCase("tr")} talebiniz aşağıdaki firmalara iletildi. Firmalar sizi en kısa sürede arayacak ve ${site.name} aracılığıyla ulaştıklarını belirtecek.`,
        "",
        firms,
        "",
        "Teklifleri karşılaştırıp dilediğiniz firmayla çalışabilirsiniz; hiçbir yükümlülüğünüz yoktur.",
        "Bir sorun olursa bu e-postayı yanıtlamanız yeterli.",
        "",
        site.name,
        site.url,
      ];
  await sendMail({
    to: lead.email!,
    replyTo: site.email,
    subject: en ? `Your request has been sent to suppliers · ${lead.code}` : `Talebiniz firmalara iletildi · ${lead.code}`,
    text: text.join("\n"),
  });
  await markCustomerNotified(lead.id);
  return true;
}

/** Müşteri geri bildirim sayfasının tam adresi. */
export function feedbackUrl(lead: Pick<Lead, "id" | "lang">): string {
  return `${site.url}${pagePath(lead.lang === "en" ? "en" : "tr", "feedback")}?t=${feedbackToken(lead.id)}`;
}

/** 7 gün sonraki "Teklif aldınız mı?" e-postası. */
export async function sendFollowup(lead: Lead): Promise<boolean> {
  if (!canEmailCustomer(lead)) return false;
  const sales = await activeSales(lead.id);
  if (!sales.length) return false;
  const en = lead.lang === "en";
  const firms = sales.map((s) => s.supplier_name).join(", ");
  const firstSent = formatDate(sales[0].sent_at, false);
  const text = en
    ? [
        `Hello ${lead.name},`,
        "",
        `On ${firstSent} we sent your ${CATEGORY_EN[lead.category]} request ${lead.code} to ${firms}. How is it going?`,
        "Please let us know with one click; it takes 30 seconds and helps us keep only reliable suppliers:",
        "",
        feedbackUrl(lead),
        "",
        site.name,
      ]
    : [
        `Merhaba ${lead.name},`,
        "",
        `${firstSent} tarihinde ${lead.code} numaralı ${CATEGORIES[lead.category].label.toLocaleLowerCase("tr")} talebinizi ${firms} firmalarına iletmiştik. Süreç nasıl gidiyor?`,
        "Tek tıkla bize bildirin; 30 saniye sürer ve yalnızca güvenilir firmalarla çalışmamıza yardımcı olur:",
        "",
        feedbackUrl(lead),
        "",
        site.name,
      ];
  await sendMail({
    to: lead.email!,
    replyTo: site.email,
    subject: en ? `Did you receive quotes? · ${lead.code}` : `Teklif aldınız mı? · ${lead.code}`,
    text: text.join("\n"),
  });
  await markFollowupSent(lead.id);
  return true;
}
