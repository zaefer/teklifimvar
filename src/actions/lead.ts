"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import * as z from "zod";
import { CATEGORIES, CATEGORY_KEYS, ILLER, isCategory, requestTitle } from "@/lib/catalog";
import { leadCode } from "@/lib/format";
import { createLead, getLead, leadBriefText, leadSummaryText, createApplication, addAttachments, addApplicationFiles } from "@/lib/leads";
import { site } from "@/config/site";
import { fieldErrorsOf, formLang, parseLeadForm, readForm, schemasFor, type FormLang } from "@/lib/lead-input";
import { pagePath } from "@/i18n/config";
import { pickFiles, saveApplicationFiles, saveFiles } from "@/lib/uploads";
import { isValidTaxId } from "@/lib/tax-id";
import { getClientInfo, rateLimit } from "@/lib/request";
import { notifyAdmin } from "@/lib/notify";
import { processNewLead, processSummary } from "@/lib/auto-forward";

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
  const lang = formLang(formData.get("lang"));
  const M = schemasFor(lang).M;
  const thanks = pagePath(lang, "thanks");
  const category = formData.get("category");
  if (!isCategory(category)) return { error: M.badCategory };

  if (looksLikeBot(formData)) redirect(`${thanks}?k=${category}`);

  const parsed = parseLeadForm(category, formData, lang);
  if (!parsed.ok) return { error: M.checkFields, fieldErrors: parsed.fieldErrors };

  const { files, error: fileError } = pickFiles(formData, "dosyalar", lang);
  if (fileError) return { error: fileError, fieldErrors: { dosyalar: fileError } };

  // Yalnızca geçerli gönderimler sayılır; formu düzelten kullanıcı engellenmez.
  const { ip, userAgent } = await getClientInfo();
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60_000)) return { error: M.tooManyLeads };

  const id = await createLead({
    ...parsed.lead,
    category,
    channel: "form",
    lang,
    declared: true,
    termsVersion: site.termsVersion,
    source: readSource(formData.get("source")),
    ip,
    userAgent,
  });

  if (files.length) {
    await addAttachments(id, await saveFiles(id, files));
  }

  // Müşteri teşekkür sayfasına hemen geçer; kontrol ve iletim arka planda yapılır.
  after(async () => {
    let auto = "";
    try {
      auto = processSummary(await processNewLead(id));
    } catch (err) {
      console.error("[talep] otomatik işlem hatası:", err);
      auto = "Otomatik kontrol hata verdi; elle kontrol edin.";
    }
    const lead = await getLead(id);
    if (!lead) return;
    const fileNote = files.length ? `\nEk dosya: ${files.length} adet` : "";
    const autoNote = auto ? `\n\n${auto}` : "";
    const langNote = lang === "en" ? " (İngilizce)" : "";
    const sentNote = lead.status === "gonderildi" ? " · otomatik iletildi" : "";
    await notifyAdmin({
      subject: `Yeni ${requestTitle(lead)} talebi${langNote} · ${lead.code}${sentNote}`,
      full: leadSummaryText(lead, { includeContact: true, adminUrl: true }) + fileNote + autoNote,
      brief: leadBriefText(lead) + fileNote + autoNote,
    });
  });

  redirect(`${thanks}?k=${category}&no=${leadCode(id)}`);
}

function applicationSchema(lang: FormLang) {
  const S = schemasFor(lang);
  return z.object({
    company: z.string().trim().min(2, S.M.company).max(150),
    legal_name: z.string().trim().min(3, S.M.legalName).max(250),
    tax_office: z.string().trim().min(2, S.M.taxOffice).max(100),
    tax_no: z
      .string()
      .transform((v) => v.replace(/\s/g, ""))
      .refine((v) => isValidTaxId(v), S.M.taxNo),
    website: z
      .string()
      .trim()
      .max(200)
      .default("")
      .refine((v) => v === "" || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(v), S.M.website),
    declaration: z.literal("on", { error: S.M.declaration }),
    terms: z.literal("on", { error: S.M.terms }),
    contact_name: z.string().trim().min(3, S.M.contactName).max(100),
    phone: S.phone,
    email: S.email,
    city: z.union([z.literal(""), z.enum(ILLER)]).default(""),
    categories: z.array(z.enum(CATEGORY_KEYS as [string, ...string[]])).min(1, S.M.categories),
    message: z.string().trim().max(2000).default(""),
    consent: z.literal("on", { error: S.M.consent }),
  });
}

export async function submitApplication(_prev: FormState, formData: FormData): Promise<FormState> {
  const lang = formLang(formData.get("lang"));
  const M = schemasFor(lang).M;
  const thanks = pagePath(lang, "firmaOlThanks");
  if (!site.supplierSignup) redirect(pagePath(lang, "home"));
  if (looksLikeBot(formData)) redirect(thanks);
  const parsed = applicationSchema(lang).safeParse(readForm(formData, ["categories"]));
  const fieldErrors: Record<string, string> = parsed.success ? {} : fieldErrorsOf(parsed.error);

  // Belgeler: vergi levhası zorunlu, diğerleri isteğe bağlı.
  const taxDoc = pickFiles(formData, "vergiLevhasi", lang);
  const otherDocs = pickFiles(formData, "belgeler", lang);
  if (taxDoc.error) fieldErrors.vergiLevhasi = taxDoc.error;
  else if (taxDoc.files.length === 0) fieldErrors.vergiLevhasi = M.taxDoc;
  if (otherDocs.error) fieldErrors.belgeler = otherDocs.error;

  if (!parsed.success || Object.keys(fieldErrors).length > 0) return { error: M.checkFields, fieldErrors };
  const { ip, userAgent } = await getClientInfo();
  if (!rateLimit(`app:${ip}`, 3, 10 * 60_000)) return { error: M.tooManyApps };
  const d = parsed.data;
  const categories = d.categories.filter(isCategory);
  const appId = await createApplication({ ...d, categories, ip, userAgent, lang, termsVersion: site.supplierTermsVersion });
  await addApplicationFiles(appId, "vergi-levhasi", await saveApplicationFiles(appId, taxDoc.files));
  await addApplicationFiles(appId, "diger", await saveApplicationFiles(appId, otherDocs.files));
  after(() =>
    notifyAdmin({
      subject: `Yeni firma başvurusu${lang === "en" ? " (İngilizce)" : ""} · ${d.company}`,
      brief: `Kategoriler: ${categories.map((c) => CATEGORIES[c].label).join(", ")}\nAyrıntılar panelde: ${site.url}/admin/firmalar`,
      full: [
        `Firma: ${d.company}`,
        `Ticari unvan: ${d.legal_name}`,
        `Vergi: ${d.tax_office} / ${d.tax_no}`,
        `Yetkili: ${d.contact_name}`,
        `Telefon: ${d.phone}`,
        d.email && `E-posta: ${d.email}`,
        d.city && `Şehir: ${d.city}`,
        `Kategoriler: ${categories.map((c) => CATEGORIES[c].label).join(", ")}`,
        d.message && `Not: ${d.message}`,
      ]
        .filter(Boolean)
        .join("\n"),
    }),
  );
  redirect(thanks);
}
