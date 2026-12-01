import "server-only";
import { site } from "@/config/site";
import { pagePath } from "@/i18n/config";
import { requestTopic } from "./catalog";
import { feedbackToken } from "./feedback-token";
import { formatDate } from "./format";
import { listSalesForLead, markCustomerNotified, markFollowupSent, type Lead } from "./leads";
import { sendMail, smtpConfigured } from "./notify";

/**
 * Müşteriye giden e-postalar (müşteri e-posta bıraktıysa ve SMTP ayarlıysa):
 *  - "Talebiniz şu firmalara iletildi": müşteri arayan firmayı tanısın, telefonu açsın.
 *  - 7 gün sonra "Teklif aldınız mı?": hangi firmanın aramadığını ve hangi talebin işe döndüğünü öğrenmek için.
 */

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
  // Firma telefonu verilmez: müşteri firmayı beklesin, aranmazsa bize dönsün (bizi atlayıp doğrudan gitmesin).
  const firms = sales.map((s) => `• ${s.supplier_name}`).join("\n");
  const one = sales.length === 1;
  const text = en
    ? [
        `Hello ${lead.name},`,
        "",
        `Your ${requestTopic(lead, "en")} request ${lead.code} has been sent to the following ${one ? "supplier" : "suppliers"}. ${one ? "It" : "They"} will contact you shortly and will mention that ${one ? "it" : "they"} reached you through ${site.name}.`,
        "",
        firms,
        "",
        one
          ? "The quote is free and you are under no obligation to buy."
          : "Compare the quotes and work with whichever supplier you prefer; you are under no obligation.",
        "If no one has called you within 1 business day, just reply to this email and we will follow up.",
        "",
        site.name,
        `${site.url}/en`,
      ]
    : [
        `Merhaba ${lead.name},`,
        "",
        `${lead.code} numaralı ${requestTopic(lead)} talebiniz aşağıdaki ${one ? "firmaya" : "firmalara"} iletildi. ${one ? "Firma" : "Firmalar"} sizi en kısa sürede arayacak ve ${site.name} aracılığıyla ulaştığını belirtecek.`,
        "",
        firms,
        "",
        one
          ? "Teklif almak ücretsizdir ve sizi satın almaya bağlamaz."
          : "Teklifleri karşılaştırıp dilediğiniz firmayla çalışabilirsiniz; hiçbir yükümlülüğünüz yoktur.",
        "1 iş günü içinde aranmazsanız bu e-postayı yanıtlamanız yeterli; takip edelim.",
        "",
        site.name,
        site.url,
      ];
  await sendMail({
    to: lead.email!,
    replyTo: site.email,
    subject: en
      ? `Your request has been sent to ${one ? "a supplier" : "suppliers"} · ${lead.code}`
      : `Talebiniz ${one ? "firmaya" : "firmalara"} iletildi · ${lead.code}`,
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
        `On ${firstSent} we sent your ${requestTopic(lead, "en")} request ${lead.code} to ${firms}. How is it going?`,
        "Please let us know with one click; it takes 30 seconds and helps us keep only reliable suppliers:",
        "",
        feedbackUrl(lead),
        "",
        site.name,
      ]
    : [
        `Merhaba ${lead.name},`,
        "",
        `${firstSent} tarihinde ${lead.code} numaralı ${requestTopic(lead)} talebinizi ${firms} firmalarına iletmiştik. Süreç nasıl gidiyor?`,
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
