import "server-only";
import * as z from "zod";
import {
  BUTCE_SECENEKLERI, FORKLIFT_TIPLERI, ILLER, MARKALAR, MONTAJ_SECENEKLERI, MUADIL_SECENEKLERI,
  OTOMASYON_TALEP_TURLERI, PALET_TIPLERI, RAF_TIPLERI, TESLIM_SECENEKLERI, ZAMAN_SECENEKLERI,
  type CategoryKey, type Option,
} from "./catalog";
import { normalizePhone } from "./format";

/** Talep formlarının (site ve panel) ortak doğrulama kuralları. */

const values = (opts: Option[]) => opts.map((o) => o.value).filter(Boolean) as [string, ...string[]];
const optionalEnum = (opts: Option[]) => z.union([z.literal(""), z.enum(values(opts))]).default("");
const optionalNumber = z
  .string()
  .trim()
  .default("")
  .refine((v) => v === "" || (/^\d+([.,]\d+)?$/.test(v) && Number(v.replace(",", ".")) < 1_000_000), "Geçerli bir sayı girin");

export const phoneSchema = z
  .string()
  .trim()
  .transform((v, ctx) => {
    const p = normalizePhone(v);
    if (!p) {
      ctx.addIssue({ code: "custom", message: "Geçerli bir telefon numarası girin (ör. 0532 123 45 67)" });
      return z.NEVER;
    }
    return p;
  });

export const emailSchema = z.union([z.literal(""), z.email("Geçerli bir e-posta adresi girin")]).default("");

const contactSchema = z.object({
  name: z.string().trim().min(3, "Ad ve soyadı yazın").max(100),
  company: z.string().trim().max(150).default(""),
  phone: phoneSchema,
  email: emailSchema,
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

export function readForm(formData: FormData, multi: string[] = []) {
  const obj: Record<string, unknown> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v !== "string") continue;
    if (multi.includes(k)) continue;
    obj[k] = v;
  }
  for (const k of multi) obj[k] = formData.getAll(k).filter((v) => typeof v === "string" && v !== "");
  return obj;
}

export function fieldErrorsOf(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "_");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

export type ParsedLead = {
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  timeline: string;
  budget: string;
  description: string;
  details: Record<string, unknown>;
};

/** Kategoriye göre formu doğrular; başarılıysa kayda hazır talep bilgisini döner. */
export function parseLeadForm(
  category: CategoryKey,
  formData: FormData,
): { ok: true; lead: ParsedLead } | { ok: false; fieldErrors: Record<string, string> } {
  const schema = category === "raf" ? rafSchema : otomasyonSchema;
  const parsed = schema.safeParse(readForm(formData, ["markalar"]));
  if (!parsed.success) return { ok: false, fieldErrors: fieldErrorsOf(parsed.error) };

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

  return {
    ok: true,
    lead: {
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
    },
  };
}
