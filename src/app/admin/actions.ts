"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminConfigured, checkPassword, clearSessionCookie, requireAdmin, setSessionCookie } from "@/lib/auth";
import { getClientInfo, rateLimit } from "@/lib/request";
import { CATEGORY_KEYS, isCategory, isLeadStatus, type CategoryKey } from "@/lib/catalog";
import { normalizePhone } from "@/lib/format";
import {
  addSale, createSupplier, deleteLead, deleteSale, getApplication, getLead, getSupplier, setApplicationStatus,
  setSalePaid, updateLeadNote, updateLeadStatus, updateSupplier, type SupplierInput,
} from "@/lib/leads";
import { deleteLeadFiles } from "@/lib/uploads";

export type AdminFormState = { error?: string; ok?: string };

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
  await addSale(leadId, supplierId, money(formData.get("price")), str(formData.get("note"), 300));
  if (lead.status === "yeni" || lead.status === "dogrulandi") await updateLeadStatus(leadId, "gonderildi");
  revalidatePath("/admin", "layout");
  return { ok: `${supplier.name} eklendi.` };
}

export async function toggleSalePaidAction(formData: FormData) {
  await requireAdmin();
  const id = int(formData.get("id"));
  if (!id) return;
  await setSalePaid(id, formData.get("paid") === "1");
  revalidatePath("/admin", "layout");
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
  const prices: Partial<Record<CategoryKey, number>> = {};
  for (const k of CATEGORY_KEYS) {
    const p = money(formData.get(`price_${k}`));
    if (p > 0) prices[k] = p;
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
  };
}

export async function createSupplierAction(_prev: AdminFormState, formData: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const input = readSupplier(formData);
  if ("error" in input) return { error: input.error };
  const id = await createSupplier(input);
  const appId = int(formData.get("applicationId"));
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
