"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import * as z from "zod";
import {
  BUTCE_SECENEKLERI, FORKLIFT_TIPLERI, ILLER, MARKALAR, MONTAJ_SECENEKLERI, MUADIL_SECENEKLERI,
  OTOMASYON_TALEP_TURLERI, PALET_TIPLERI, RAF_TIPLERI, TESLIM_SECENEKLERI, ZAMAN_SECENEKLERI,
  CATEGORIES, CATEGORY_KEYS, isCategory, type Option,
} from "@/lib/catalog";
import { normalizePhone, leadCode } from "@/lib/format";
import { createLead, getLead, leadSummaryText, createApplication, addAttachments } from "@/lib/leads";
import { pickFiles, saveFiles } from "@/lib/uploads";
import { getClientInfo, rateLimit } from "@/lib/request";
import { notifyAdmin } from "@/lib/notify";

export type FormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};

const values = (opts: Option[]) => opts.map((o) => o.value).filter(Boolean) as [string, ...string[]];
const optionalEnum = (opts: Option[]) => z.union([z.literal(""), z.enum(values(opts))]).default("");
const optionalNumber = z
  .string()
  .trim()
  .default("")
  .refine((v) => v === "" || (/^\d+([.,]\d+)?$/.test(v) && Number(v.replace(",", ".")) < 1_000_000), "Geçerli bir sayı girin");

const contactSchema = z.object({
  name: z.string().trim().min(3, "Adınızı ve soyadınızı yazın").max(100),
  company: z.string().trim().max(150).default(""),
  phone: z
    .string()
    .trim()
    .transform((v, ctx) => {
      const p = normalizePhone(v);
      if (!p) {
        ctx.addIssue({ code: "custom", message: "Geçerli bir telefon numarası girin (ör. 0532 123 45 67)" });
        return z.NEVER;
      }
      return p;
    }),
  email: z.union([z.literal(""), z.email("Geçerli bir e-posta adresi girin")]).default(""),
  city: z.enum(ILLER, { error: "İl seçin" }),
  district: z.string().trim().max(80).default(""),
  description: z.string().trim().max(3000, "Açıklama en fazla 3000 karakter olabilir").default(""),
  consent: z.literal("on", { error: "Devam etmek için onay kutusunu işaretleyin" }),
});

const rafSchema = contactSchema.extend({
  timeline: z.enum(values(ZAMAN_SECENEKLERI), { error: "Ne zaman ihtiyacınız olduğunu seçin" }),
  budget: optionalEnum(BUTCE_SECENEKLERI),
  rafTipi: z.enum(values(RAF_TIPLERI), { error: "Raf tipini seçin (emin değilseniz \"Emin değilim\")" }),
  depoEn: optionalNumber,
  depoBoy: optionalNumber,
  tavan: optionalNumber,
  paletTipi: optionalEnum(PALET_TIPLERI),
  paletAgirligi: optionalNumber,
  kapasite: z.string().trim().max(60).default(""),
  forklift: optionalEnum(FORKLIFT_TIPLERI),
  montaj: optionalEnum(MONTAJ_SECENEKLERI),
  ikinciEl: z.union([z.literal("evet"), z.literal("")]).default(""),
});

const otomasyonSchema = contactSchema.extend({
  talepTuru: z.enum(values(OTOMASYON_TALEP_TURLERI), { error: "Talep türünü seçin" }),
  markalar: z.array(z.enum(values(MARKALAR))).max(MARKALAR.length).default([]),
  muadil: optionalEnum(MUADIL_SECENEKLERI),
  teslim: z.enum(values(TESLIM_SECENEKLERI), { error: "Teslim beklentinizi seçin" }),
  urunListesi: z.string().trim().max(8000, "Ürün listesi çok uzun; dosya olarak yükleyin").default(""),
});

function readForm(formData: FormData, multi: string[] = []) {
  const obj: Record<string, unknown> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v !== "string") continue;
    if (multi.includes(k)) continue;
    obj[k] = v;
  }
  for (const k of multi) obj[k] = formData.getAll(k).filter((v) => typeof v === "string" && v !== "");
  return obj;
}

function fieldErrorsOf(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "_");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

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

  const schema = category === "raf" ? rafSchema : otomasyonSchema;
  const parsed = schema.safeParse(readForm(formData, ["markalar"]));
  if (!parsed.success) {
    return { error: "Lütfen işaretli alanları kontrol edin.", fieldErrors: fieldErrorsOf(parsed.error) };
  }

  const { files, error: fileError } = pickFiles(formData);
  if (fileError) return { error: fileError, fieldErrors: { dosyalar: fileError } };

  // Yalnızca geçerli gönderimler sayılır; formu düzelten kullanıcı engellenmez.
  const { ip, userAgent } = await getClientInfo();
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60_000)) {
    return { error: "Kısa sürede çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin veya bizi arayın." };
  }

  const d = parsed.data as z.infer<typeof rafSchema> & z.infer<typeof otomasyonSchema>;
  const details: Record<string, unknown> =
    category === "raf"
      ? {
          rafTipi: d.rafTipi, depoEn: d.depoEn, depoBoy: d.depoBoy, tavan: d.tavan, paletTipi: d.paletTipi,
          paletAgirligi: d.paletAgirligi, kapasite: d.kapasite, forklift: d.forklift, montaj: d.montaj, ikinciEl: d.ikinciEl,
        }
      : { talepTuru: d.talepTuru, markalar: d.markalar, muadil: d.muadil, teslim: d.teslim, urunListesi: d.urunListesi };
  for (const k of Object.keys(details)) {
    const v = details[k];
    if (v === "" || (Array.isArray(v) && v.length === 0)) delete details[k];
  }

  const id = await createLead({
    category,
    name: d.name,
    company: d.company,
    phone: d.phone,
    email: d.email,
    city: d.city,
    district: d.district,
    timeline: category === "raf" ? d.timeline : d.teslim,
    budget: category === "raf" ? d.budget : "",
    description: d.description,
    details,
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
  phone: contactSchema.shape.phone,
  email: z.union([z.literal(""), z.email("Geçerli bir e-posta adresi girin")]).default(""),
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
