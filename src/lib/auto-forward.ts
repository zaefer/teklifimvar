import "server-only";
import { envValue } from "@/config/env-value";
import { site } from "@/config/site";
import { requestTitle, requestTopic } from "./catalog";
import { aiReviewEnabled, reviewLead, type AiVerdict } from "./ai-review";
import {
  addSale, autoForwardSuppliers, getLead, leadRiskSignals, leadSummaryText, listAttachments, priceFor, saveAiVerdict, updateLeadStatus,
  type Attachment, type Lead, type Supplier,
} from "./leads";
import { sendMail, smtpConfigured } from "./notify";
import { attachmentPath } from "./uploads";
import { notifyCustomerForwarded } from "./customer-mail";
import { getProduct, type Seller } from "./products";

function sellerMatches(s: Supplier, seller: Seller): boolean {
  const domain = (e: string | null | undefined) => (e ?? "").split("@")[1]?.toLowerCase() ?? "";
  return s.name.toLocaleLowerCase("tr").includes(seller.name.toLocaleLowerCase("tr")) || (domain(s.email) !== "" && domain(s.email) === domain(seller.email));
}

/**
 * Otomatik iletim: yapay zekâ "uygun" dediyse ve kural tabanlı kontrollerde kırmızı uyarı yoksa talep,
 * otomatik iletimi açık firmalara e-postayla gönderilir ve ücret kaydı oluşturulur.
 * Açmak için AUTO_FORWARD=1 (ayrıca ANTHROPIC_API_KEY ve SMTP ayarları gerekir).
 */
export function autoForwardEnabled(): boolean {
  return envValue(process.env.AUTO_FORWARD) === "1" && aiReviewEnabled() && smtpConfigured();
}

export type ProcessResult = {
  verdict: AiVerdict | null;
  forwardedTo: string[];
  failed: string[];
  /** Otomatik iletilmediyse nedeni (yönetici bildirimi için). */
  heldBecause: string | null;
  /** Müşteriye "talebiniz iletildi" e-postası gitti mi? */
  customerNotified?: boolean;
};

const MAX_ATTACH_BYTES = 20 * 1024 * 1024;

function supplierEmailText(lead: Lead, supplier: Supplier) {
  const hello = supplier.contact_name ? `Merhaba ${supplier.contact_name},` : "Merhaba,";
  return [
    hello,
    "",
    `${site.name} üzerinden size uygun yeni bir ${requestTopic(lead)} talebi iletiyoruz.`,
    "",
    leadSummaryText(lead, { includeContact: true }),
    "",
    "Talep sahte çıkarsa veya müşteriye ulaşamazsanız en geç 3 iş günü içinde bu e-postayı yanıtlayarak bildirin; ücretlendirilmez.",
    "",
    site.name,
    site.url,
  ].join("\n");
}

async function emailLeadToSupplier(lead: Lead, supplier: Supplier, files: Attachment[]) {
  let total = 0;
  const attachments = [];
  for (const f of files) {
    total += f.size;
    if (total > MAX_ATTACH_BYTES) break; // e-posta sınırını aşmasın; kalanlar panelden paylaşılır
    attachments.push({ filename: f.original_name, path: attachmentPath(lead.id, f.stored_name) });
  }
  const skipped = files.length - attachments.length;
  await sendMail({
    to: supplier.email!,
    replyTo: site.email,
    subject: `${site.name} · Yeni ${requestTitle(lead)} talebi · ${lead.city} (${lead.code})`,
    text: supplierEmailText(lead, supplier) + (skipped ? `\n\n(${skipped} ek dosya boyut nedeniyle eklenemedi; isterseniz iletelim.)` : ""),
    attachments,
  });
}

/** Yeni gelen bir talebi yapay zekâya kontrol ettirir ve uygunsa otomatik iletir. */
export async function processNewLead(leadId: number): Promise<ProcessResult> {
  const result: ProcessResult = { verdict: null, forwardedTo: [], failed: [], heldBecause: null };
  let lead = await getLead(leadId);
  if (!lead) return result;
  if (!aiReviewEnabled()) return result; // yapay zekâ kapalı: eskisi gibi elle iletim

  const files = await listAttachments(leadId);
  result.verdict = await reviewLead(lead, files.length);
  await saveAiVerdict(leadId, result.verdict.status, result.verdict.reasons);

  if (!autoForwardEnabled()) return { ...result, heldBecause: "otomatik iletim kapalı" };
  if (result.verdict.status !== "ok") return { ...result, heldBecause: "yapay zekâ onaylamadı" };

  lead = (await getLead(leadId))!;
  if (lead.status !== "yeni") return { ...result, heldBecause: "talep zaten işlenmiş" };
  const warnings = (await leadRiskSignals(lead)).filter((r) => r.level === "warn");
  if (warnings.length) return { ...result, heldBecause: `kırmızı uyarı: ${warnings[0].text}` };

  let suppliers = await autoForwardSuppliers(lead.category, site.maxSuppliersPerLead);
  if (lead.category === "urun") {
    // Ürün talebi yalnızca o ürünün satıcısına gider (panelde firma adı veya e-posta alan adı satıcıyla eşleşmeli).
    const product = getProduct(String(lead.details.urun ?? ""));
    suppliers = product ? suppliers.filter((s) => sellerMatches(s, product.seller)) : [];
  }
  if (!suppliers.length) return { ...result, heldBecause: "otomatik iletimi açık uygun firma yok" };

  for (const s of suppliers) {
    try {
      await emailLeadToSupplier(lead, s, files);
      await addSale(lead.id, s.id, priceFor(s, lead), "Otomatik iletildi (yapay zekâ onaylı)", {
        auto: true,
        emailSentAt: new Date().toISOString(),
      });
      result.forwardedTo.push(s.name);
    } catch (err) {
      console.error(`[otomatik iletim] ${s.name} firmasına gönderilemedi:`, err);
      result.failed.push(s.name);
    }
  }
  if (result.forwardedTo.length) {
    await updateLeadStatus(lead.id, "gonderildi");
    try {
      result.customerNotified = await notifyCustomerForwarded((await getLead(lead.id))!);
    } catch (err) {
      console.error("[otomatik iletim] müşteriye bilgi e-postası gönderilemedi:", err);
    }
  } else result.heldBecause = "e-posta gönderilemedi";
  return result;
}

/** Yönetici bildirimine eklenecek kısa satır (kişisel veri içermez). */
export function processSummary(r: ProcessResult): string {
  const lines: string[] = [];
  if (r.verdict) {
    const label = { ok: "uygun", review: "incelenmeli", reject: "şüpheli", error: "kontrol edilemedi" }[r.verdict.status];
    lines.push(`Yapay zekâ: ${label}${r.verdict.reasons[0] ? ` (${r.verdict.reasons[0]})` : ""}`);
  }
  if (r.forwardedTo.length) lines.push(`Otomatik iletildi: ${r.forwardedTo.join(", ")}${r.customerNotified ? " (müşteriye bilgi e-postası gitti)" : ""}`);
  if (r.failed.length) lines.push(`Gönderilemedi: ${r.failed.join(", ")}`);
  if (!r.forwardedTo.length && r.heldBecause) {
    lines.push(
      r.verdict?.status === "ok" && r.heldBecause === "otomatik iletim kapalı"
        ? "İletmeye hazır: panelden tek tıkla iletebilirsiniz (otomatik iletim kapalı)."
        : `Elle kontrol gerekiyor: ${r.heldBecause}`,
    );
  }
  return lines.join("\n");
}
