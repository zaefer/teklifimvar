"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { pagePath } from "@/i18n/config";
import { verifyFeedbackToken } from "@/lib/feedback-token";
import { FEEDBACK_KINDS, getLead, isFeedbackKind, listSalesForLead, saveFeedback, updateLeadStatus } from "@/lib/leads";
import { notifyAdmin } from "@/lib/notify";
import { getClientInfo, rateLimit } from "@/lib/request";
import { site } from "@/config/site";

/** Müşterinin "Teklif aldınız mı?" cevabını kaydeder. */
export async function submitFeedback(formData: FormData) {
  const token = String(formData.get("t") ?? "");
  const id = verifyFeedbackToken(token);
  const lead = id ? await getLead(id) : null;
  if (!lead) redirect("/");
  const base = `${pagePath(lead.lang === "en" ? "en" : "tr", "feedback")}?t=${encodeURIComponent(token)}`;

  const { ip } = await getClientInfo();
  if (!rateLimit(`feedback:${ip}`, 20, 10 * 60_000)) redirect(`${base}&err=1`);

  const kind = formData.get("kind");
  if (!isFeedbackKind(kind)) redirect(`${base}&err=1`);
  const sales = (await listSalesForLead(lead.id)).filter((s) => s.status !== "iptal");
  const chosen = Number(formData.get("supplier"));
  const winner = kind === "isi_verdim" ? sales.find((s) => s.supplier_id === chosen) ?? null : null;
  const note = String(formData.get("note") ?? "").trim().slice(0, 1000);

  await saveFeedback(lead.id, kind, winner?.supplier_id ?? null, note);
  if (lead.status === "gonderildi" && kind === "isi_verdim") await updateLeadStatus(lead.id, "kazanildi");
  if (lead.status === "gonderildi" && kind === "vazgectim") await updateLeadStatus(lead.id, "sonucsuz");

  after(async () => {
    const label = FEEDBACK_KINDS[kind].admin;
    const firms = sales.map((s) => s.supplier_name).join(", ");
    const brief = [
      `${lead.code} müşteri geri bildirimi: ${label}${winner ? ` → ${winner.supplier_name}` : ""}`,
      `İletilen firmalar: ${firms || "-"}`,
      kind === "aranmadim" ? "Firmaları arayıp müşteriye dönmelerini hatırlatın." : "",
      `Ayrıntılar panelde: ${site.url}/admin/talepler/${lead.id}`,
    ].filter(Boolean).join("\n");
    await notifyAdmin({
      subject: `Geri bildirim: ${label} · ${lead.code}`,
      brief,
      full: brief + (note ? `\n\nMüşterinin notu: ${note}` : ""),
    });
  });

  redirect(`${base}&ok=1`);
}
