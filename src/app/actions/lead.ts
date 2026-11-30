"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import * as z from "zod";
import { CATEGORIES, CATEGORY_KEYS, ILLER, isCategory } from "@/lib/catalog";
import { leadCode } from "@/lib/format";
import { createLead, getLead, leadSummaryText, createApplication, addAttachments } from "@/lib/leads";
import { emailSchema, fieldErrorsOf, parseLeadForm, phoneSchema, readForm } from "@/lib/lead-input";
import { pickFiles, saveFiles } from "@/lib/uploads";
import { getClientInfo, rateLimit } from "@/lib/request";
import { notifyAdmin } from "@/lib/notify";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

function readSource(raw: FormDataEntryValue | null): Record<string, string> {
  if (typeof raw !== "string" || !raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const allowed = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "landing", "referrer"];
    const out: Record<string, string> = {};
    for (const k of allowed) {
      const v = parsed[k];
      if (typeof v === "string" && v) out[k] = v.slice(0, 300);
    }
    return out;
  } catch {
    return {};
  }
}

/** Basit bot kontrolleri: gizli alan dolu ya da form çok hızlı gönderildiyse. */
function looksLikeBot(formData: FormData): boolean {
  if (String(formData.get("website") ?? "") !== "") return true;
  const started = Number(formData.get("_t") ?? 0);
  if (started && Date.now() - started < 2500) return true;
  return false;
}

export async function submitLead(_prev: FormState, formData: FormData): Promise<FormState> {
  const category = formData.get("category");
  if (!isCategory(category)) return { error: "Geçersiz kategori." };

  if (looksLikeBot(formData)) redirect(`/tesekkurler?k=${category}`);

  const parsed = parseLeadForm(category, formData);
  if (!parsed.ok) return { error: "Lütfen işaretli alanları kontrol edin.", fieldErrors: parsed.fieldErrors };

  const { files, error: fileError } = pickFiles(formData);
  if (fileError) return { error: fileError, fieldErrors: { dosyalar: fileError } };

  // Yalnızca geçerli gönderimler sayılır; formu düzelten kullanıcı engellenmez.
  const { ip, userAgent } = await getClientInfo();
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60_000)) {
    return { error: "Kısa sürede çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin veya bizi arayın." };
  }

  const id = await createLead({
    ...parsed.lead,
    category,
    channel: "form",
    source: readSource(formData.get("source")),
    ip,
    userAgent,
  });

  if (files.length) {
    await addAttachments(id, await saveFiles(id, files));
  }

  after(async () => {
    const lead = await getLead(id);
    if (!lead) return;
    const fileNote = files.length ? `\nEk dosya: ${files.length} adet` : "";
    await notifyAdmin(`Yeni ${CATEGORIES[category].label} talebi · ${lead.code}`, leadSummaryText(lead, { includeContact: true, adminUrl: true }) + fileNote);
  });

  redirect(`/tesekkurler?k=${category}&no=${leadCode(id)}`);
}

const applicationSchema = z.object({
  company: z.string().trim().min(2, "Firma adını yazın").max(150),
  contact_name: z.string().trim().min(3, "Yetkili adını yazın").max(100),
  phone: phoneSchema,
  email: emailSchema,
  city: z.union([z.literal(""), z.enum(ILLER)]).default(""),
  categories: z.array(z.enum(CATEGORY_KEYS as [string, ...string[]])).min(1, "En az bir kategori seçin"),
  message: z.string().trim().max(2000).default(""),
  consent: z.literal("on", { error: "Devam etmek için onay kutusunu işaretleyin" }),
});

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  if (looksLikeBot(formData)) redirect("/firma-ol/tesekkurler");
  const parsed = applicationSchema.safeParse(readForm(formData, ["categories"]));
  if (!parsed.success) return { error: "Lütfen işaretli alanları kontrol edin.", fieldErrors: fieldErrorsOf(parsed.error) };
  const { ip } = await getClientInfo();
  if (!rateLimit(`app:${ip}`, 3, 10 * 60_000)) {
    return { error: "Kısa sürede çok fazla başvuru gönderildi. Lütfen daha sonra tekrar deneyin." };
  }
  const d = parsed.data;
  const categories = d.categories.filter(isCategory);
  await createApplication({ ...d, categories, ip });
  after(() =>
    notifyAdmin(
      `Yeni firma başvurusu · ${d.company}`,
      [
        `Firma: ${d.company}`,
        `Yetkili: ${d.contact_name}`,
        `Telefon: ${d.phone}`,
        d.email && `E-posta: ${d.email}`,
        d.city && `Şehir: ${d.city}`,
        `Kategoriler: ${categories.map((c) => CATEGORIES[c].label).join(", ")}`,
        d.message && `Not: ${d.message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  );
  redirect("/firma-ol/tesekkurler");
}
