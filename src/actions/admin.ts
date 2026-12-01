"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminConfigured, checkPassword, clearSessionCookie, requireAdmin, setSessionCookie } from "@/lib/auth";
import { getClientInfo, rateLimit } from "@/lib/request";
import { CATEGORY_KEYS, isCategory, isChannel, isLeadStatus, isSaleStatus, type CategoryKey } from "@/lib/catalog";
import { isMonthKey, monthRange, normalizePhone } from "@/lib/format";
import {
  addAttachments, leadRiskSignals, listAttachments, saveAiVerdict, addSale, createLead, createSupplier, deleteLead, deleteSale, getApplication, getLead, getSupplier,
  markMonthInvoiced, markMonthPaid, setApplicationStatus, setSaleStatus, updateLeadNote, updateLeadStatus, updateSupplier,
  type SupplierInput,
} from "@/lib/leads";
import { parseLeadForm } from "@/lib/lead-input";
import { aiReviewEnabled, reviewLead } from "@/lib/ai-review";
import { notifyCustomerForwarded } from "@/lib/customer-mail";
import { smtpConfigured } from "@/lib/notify";
import { getStatement } from "@/lib/statement";
import { saveFeeStatus } from "@/lib/fees";
import { deleteLeadFiles, pickFiles, saveFiles } from "@/lib/uploads";

export type AdminFormState = { error?: string; ok?: string; fieldErrors?: Record<string, string> };

function int(v: FormDataEntryValue | null): number {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : 0;
}

function money(v: FormDataEntryValue | null): number {
  const n = Number(String(v ?? "").replace(/[^\d]/g, ""));
  return Number.isFinite(n) ? Math.min(n, 100_000_000) : 0;
}

function str(v: FormDataEntryValue | null, max = 500): string {
  return String(v ?? "").trim().slice(0, max);
}

/* ---------- Giriş ---------- */

export async function login(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  if (!adminConfigured()) {
    return { error: "Yönetici girişi ayarlanmamış: ADMIN_PASSWORD ve en az 32 karakterlik SESSION_SECRET tanımlayın." };
  }
  const { ip } = await getClientInfo();
  if (!rateLimit(`login:${ip}`, 8, 15 * 60_000)) {
    return { error: "Çok fazla deneme yapıldı. 15 dakika sonra tekrar deneyin." };
  }
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    return { error: "Şifre hatalı." };
  }
  await setSessionCookie();
  redirect("/admin");
}

export async function logout() {
  await clearSessionCookie();
  redirect("/admin/giris");
}

/* ---------- Talepler ---------- */

export async function setLeadStatusAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  const status = formData.get("status");
  if (!id || !isLeadStatus(status)) return;
  await updateLeadStatus(id, status);
  revalidatePath("/admin", "layout");
}

export async function aiReviewLeadAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  const lead = id ? await getLead(id) : null;
  if (!lead || !aiReviewEnabled()) return;
  const files = await listAttachments(id);
  const verdict = await reviewLead(lead, files.length);
  await saveAiVerdict(id, verdict.status, verdict.reasons);
  revalidatePath(`/admin/talepler/${id}`);
}

export async function notifyCustomerAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const id = int(formData.get("id"));
  const lead = id ? await getLead(id) : null;
  if (!lead) return { error: "Talep bulunamadı." };
  if (!lead.email) return { error: "Müşteri e-posta adresi bırakmamış." };
  if (!smtpConfigured()) return { error: "E-posta (SMTP) ayarları girilmemiş." };
  try {
    if (!(await notifyCustomerForwarded(lead))) return { error: "Önce talebi en az bir firmaya iletin." };
  } catch (err) {
    console.error("[panel] müşteri e-postası gönderilemedi:", err);
    return { error: "E-posta gönderilemedi; SMTP ayarlarını kontrol edin." };
  }
  revalidatePath(`/admin/talepler/${id}`);
  return { ok: "Müşteriye e-posta gönderildi." };
}

export async function saveLeadNoteAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  if (!id) return;
  await updateLeadNote(id, str(formData.get("note"), 5000));
  revalidatePath(`/admin/talepler/${id}`);
}

export async function deleteLeadAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  if (!id) return;
  await deleteLead(id);
  await deleteLeadFiles(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/talepler");
}

export async function addSaleAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const leadId = int(formData.get("leadId"));
  const supplierId = int(formData.get("supplierId"));
  if (!leadId || !supplierId) return { error: "Firma seçin." };
  const [lead, supplier] = await Promise.all([getLead(leadId), getSupplier(supplierId)]);
  if (!lead || !supplier) return { error: "Talep veya firma bulunamadı." };
  if (lead.status === "gecersiz") return { error: "Bu talep geçersiz olarak işaretli; firmalara iletilemez." };
  // Sahte talep satmamak için: otomatik kontrollerde kırmızı uyarı varsa iletmeden önce açık onay istenir.
  const warnings = (await leadRiskSignals(lead)).filter((r) => r.level === "warn");
  if (warnings.length && formData.get("ack") !== "on") {
    return { error: "Bu talepte kırmızı uyarı var. Kontrol edip \"Uyarıları gördüm\" kutusunu işaretleyin." };
  }
  await addSale(leadId, supplierId, money(formData.get("price")), str(formData.get("note"), 300));
  if (lead.status === "yeni" || lead.status === "dogrulandi") await updateLeadStatus(leadId, "gonderildi");
  revalidatePath("/admin", "layout");
  return { ok: `${supplier.name} eklendi.` };
}

export async function setSaleStatusAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  const status = formData.get("status");
  if (!id || !isSaleStatus(status)) return;
  await setSaleStatus(id, status);
  revalidatePath("/admin", "layout");
}

export async function invoiceMonthAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const supplierId = int(formData.get("supplierId"));
  const month = formData.get("month");
  if (!supplierId || !isMonthKey(month)) return { error: "Geçersiz firma veya ay." };
  const invoiceNo = str(formData.get("invoiceNo"), 50);
  const invoiceDate = str(formData.get("invoiceDate"), 10);
  if (!invoiceNo) return { error: "Fatura numarasını yazın." };
  const st = await getStatement(supplierId, month);
  if (!st) return { error: "Firma bulunamadı." };
  const res = await markMonthInvoiced(supplierId, monthRange(month), invoiceNo, invoiceDate);
  let changed = res.changes;
  if (st.fee?.status === "iletildi") {
    await saveFeeStatus(st.supplier, month, "faturalandi", { invoiceNo, invoiceDate });
    changed++;
  }
  revalidatePath("/admin", "layout");
  return changed > 0 ? { ok: `${changed} kalem faturalandı olarak işaretlendi.` } : { error: "Bu ayda faturalanacak kalem yok." };
}

export async function payMonthAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const supplierId = int(formData.get("supplierId"));
  const month = formData.get("month");
  if (!supplierId || !isMonthKey(month)) return { error: "Geçersiz firma veya ay." };
  const st = await getStatement(supplierId, month);
  if (!st) return { error: "Firma bulunamadı." };
  const res = await markMonthPaid(supplierId, monthRange(month));
  let changed = res.changes;
  if (st.fee && (st.fee.status === "iletildi" || st.fee.status === "faturalandi")) {
    await saveFeeStatus(st.supplier, month, "odendi");
    changed++;
  }
  revalidatePath("/admin", "layout");
  return changed > 0 ? { ok: `${changed} kalem ödendi olarak işaretlendi.` } : { error: "Bu ayda ödenmemiş kalem yok." };
}

export async function setFeeStatusAction(formData: FormData) {
  await requireAdmin();
  const supplierId = int(formData.get("supplierId"));
  const month = formData.get("month");
  const status = formData.get("status");
  if (!supplierId || !isMonthKey(month) || !isSaleStatus(status)) return;
  const supplier = await getSupplier(supplierId);
  if (!supplier) return;
  await saveFeeStatus(supplier, month, status);
  revalidatePath("/admin", "layout");
}

export async function createManualLeadAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const category = formData.get("category");
  const channel = formData.get("channel");
  if (!isCategory(category)) return { error: "Kategori seçin.", fieldErrors: { category: "Kategori seçin" } };
  const channelOk = isChannel(channel) && channel !== "form";
  const parsed = parseLeadForm(category, formData, "tr", { isPublic: false });
  if (!parsed.ok || !channelOk) {
    return {
      error: "Lütfen işaretli alanları kontrol edin.",
      fieldErrors: { ...(channelOk ? {} : { channel: "Talebin nereden geldiğini seçin" }), ...(parsed.ok ? {} : parsed.fieldErrors) },
    };
  }
  const { files, error: fileError } = pickFiles(formData);
  if (fileError) return { error: fileError, fieldErrors: { dosyalar: fileError } };
  const id = await createLead({
    ...parsed.lead,
    category,
    channel,
    consentNote: str(formData.get("consentNote"), 300),
    status: "dogrulandi",
    source: {},
    ip: "panel",
    userAgent: "",
  });
  if (files.length) await addAttachments(id, await saveFiles(id, files));
  revalidatePath("/admin", "layout");
  redirect(`/admin/talepler/${id}`);
}

export async function deleteSaleAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  if (!id) return;
  await deleteSale(id);
  revalidatePath("/admin", "layout");
}

/* ---------- Firmalar ---------- */

function readSupplier(formData: FormData): SupplierInput | { error: string } {
  const name = str(formData.get("name"), 150);
  if (name.length < 2) return { error: "Firma adını yazın." };
  const phoneRaw = str(formData.get("phone"), 30);
  const phone = phoneRaw ? normalizePhone(phoneRaw) : "";
  if (phoneRaw && !phone) return { error: "Telefon numarası geçersiz." };
  const categories = formData.getAll("categories").filter(isCategory) as CategoryKey[];
  const autoForward = formData.get("auto_forward") === "on";
  const emailRaw = str(formData.get("email"), 150);
  if (emailRaw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw)) return { error: "E-posta adresi geçersiz." };
  if (autoForward && !emailRaw) return { error: "Otomatik iletim için firmanın e-posta adresini girin." };
  const prices: Partial<Record<CategoryKey, number>> = {};
  const pricesBig: Partial<Record<CategoryKey, number>> = {};
  for (const k of CATEGORY_KEYS) {
    const p = money(formData.get(`price_${k}`));
    if (p > 0) prices[k] = p;
    const pb = money(formData.get(`price_big_${k}`));
    if (pb > 0) pricesBig[k] = pb;
  }
  return {
    name,
    contact_name: str(formData.get("contact_name"), 100),
    phone: phone ?? "",
    email: str(formData.get("email"), 150),
    city: str(formData.get("city"), 60),
    categories,
    prices,
    notes: str(formData.get("notes"), 3000),
    legal_name: str(formData.get("legal_name"), 200),
    tax_office: str(formData.get("tax_office"), 100),
    tax_no: str(formData.get("tax_no"), 20).replace(/\s/g, ""),
    billing_address: str(formData.get("billing_address"), 500),
    agreement_date: /^\d{4}-\d{2}-\d{2}$/.test(str(formData.get("agreement_date"), 10)) ? str(formData.get("agreement_date"), 10) : "",
    payment_days: Math.min(Math.max(int(formData.get("payment_days")) || 15, 0), 180),
    monthly_fee: money(formData.get("monthly_fee")),
    fee_waive_if_no_leads: formData.get("fee_waive_if_no_leads") === "on",
    auto_forward: autoForward,
    prices_big: pricesBig,
  };
}

export async function createSupplierAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const input = readSupplier(formData);
  if ("error" in input) return { error: input.error };
  const appId = int(formData.get("applicationId"));
  const id = await createSupplier({ ...input, application_id: appId || null });
  if (appId) await setApplicationStatus(appId, "eklendi");
  revalidatePath("/admin", "layout");
  redirect(`/admin/firmalar/${id}`);
}

export async function updateSupplierAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const id = int(formData.get("id"));
  if (!id) return { error: "Firma bulunamadı." };
  const input = readSupplier(formData);
  if ("error" in input) return { error: input.error };
  await updateSupplier(id, { ...input, active: formData.get("active") === "on" });
  revalidatePath("/admin", "layout");
  return { ok: "Kaydedildi." };
}

export async function archiveApplicationAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  if (!id || !(await getApplication(id))) return;
  await setApplicationStatus(id, "arsiv");
  revalidatePath("/admin/firmalar");
}
