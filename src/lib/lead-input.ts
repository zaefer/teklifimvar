import "server-only";
import * as z from "zod";
import {
  BUTCE_SECENEKLERI, FORKLIFT_TIPLERI, ILLER, MARKALAR, MONTAJ_SECENEKLERI, MUADIL_SECENEKLERI,
  OTOMASYON_TALEP_TURLERI, PALET_TIPLERI, RAF_TIPLERI, TESLIM_SECENEKLERI, ZAMAN_SECENEKLERI,
  KULLANIM_SECENEKLERI, PRODUCT_OPTIONS, type CategoryKey, type Option,
} from "./catalog";
import { normalizePhone } from "./format";
import { isValidTaxId } from "./tax-id";

/** Talep formlarının (site ve panel) ortak doğrulama kuralları. */

const values = (opts: Option[]) => opts.map((o) => o.value).filter(Boolean) as [string, ...string[]];
const optionalEnum = (opts: Option[]) => z.union([z.literal(""), z.enum(values(opts))]).default("");
/** Doğrulama mesajları (sitenin diline göre). */
export const MESSAGES = {
  tr: {
    number: "Geçerli bir sayı girin",
    phone: "Geçerli bir telefon numarası girin (ör. 0532 123 45 67)",
    email: "Geçerli bir e-posta adresi girin",
    name: "Ad ve soyadı yazın",
    city: "İl seçin",
    description: "Açıklama en fazla 3000 karakter olabilir",
    consent: "Devam etmek için onay kutusunu işaretleyin",
    timeline: "Ne zaman ihtiyacınız olduğunu seçin",
    rafTipi: 'Raf tipini seçin (emin değilseniz "Emin değilim")',
    talepTuru: "Talep türünü seçin",
    teslim: "Teslim beklentinizi seçin",
    urunListesi: "Ürün listesi çok uzun; dosya olarak yükleyin",
    company: "Firma adını yazın",
    contactName: "Yetkili adını yazın",
    categories: "En az bir kategori seçin",
    checkFields: "Lütfen işaretli alanları kontrol edin.",
    tooManyLeads: "Kısa sürede çok fazla talep gönderildi. Lütfen birkaç dakika sonra tekrar deneyin veya bizi arayın.",
    tooManyApps: "Kısa sürede çok fazla başvuru gönderildi. Lütfen daha sonra tekrar deneyin.",
    badCategory: "Geçersiz kategori.",
    legalName: "Ticari unvanı yazın",
    taxOffice: "Vergi dairesini yazın",
    taxNo: "Geçerli bir vergi numarası (10 hane) veya T.C. kimlik numarası (11 hane) girin",
    declaration: "Bilgilerin doğruluğunu beyan etmeniz gerekiyor",
    terms: "Tedarikçi Koşulları'nı kabul etmeniz gerekiyor",
    taxDoc: "Vergi levhanızı yükleyin (PDF veya fotoğraf)",
    website: "Geçerli bir web adresi girin",
    customerCompany: "Firma / işletme adını yazın",
    optionalTaxNo: "Vergi numarası geçersiz görünüyor; kontrol edin veya boş bırakın",
    customerDeclaration: "Devam etmek için beyan kutusunu işaretleyin",
    product: "Ürün seçin",
    quantity: "Adet girin (ör. 10)",
    usage: "Kimin için olduğunu seçin",
  },
  en: {
    number: "Enter a valid number",
    phone: "Enter a valid phone number (e.g. +90 532 123 45 67)",
    email: "Enter a valid email address",
    name: "Enter your full name",
    city: "Select a province",
    description: "The description can be at most 3000 characters",
    consent: "Please tick the consent box to continue",
    timeline: "Select when you need it",
    rafTipi: 'Select a racking type (choose "Not sure" if you don\'t know)',
    talepTuru: "Select a request type",
    teslim: "Select the expected delivery",
    urunListesi: "The parts list is too long; please upload it as a file",
    company: "Enter your company name",
    contactName: "Enter the contact person's name",
    categories: "Select at least one category",
    checkFields: "Please check the highlighted fields.",
    tooManyLeads: "Too many requests were sent in a short time. Please try again in a few minutes or call us.",
    tooManyApps: "Too many applications were sent in a short time. Please try again later.",
    badCategory: "Invalid category.",
    legalName: "Enter the registered company name",
    taxOffice: "Enter the tax office",
    taxNo: "Enter a valid Turkish tax number (10 digits) or national ID number (11 digits)",
    declaration: "You must confirm that the information is accurate",
    terms: "You must accept the Supplier Terms",
    taxDoc: "Upload your tax certificate (vergi levhası) as a PDF or photo",
    website: "Enter a valid web address",
    customerCompany: "Enter your company / business name",
    optionalTaxNo: "This tax number looks invalid; check it or leave it blank",
    customerDeclaration: "Please tick the declaration box to continue",
    product: "Select a product",
    quantity: "Enter a quantity (e.g. 10)",
    usage: "Select who it is for",
  },
} as const;
export type FormLang = keyof typeof MESSAGES;

export function formLang(v: unknown): FormLang {
  return v === "en" ? "en" : "tr";
}

/** public: sitedeki form (firma adı ve beyan zorunlu); panelden elle girilen taleplerde zorunlu değil. */
function buildSchemas(lang: FormLang, isPublic: boolean) {
  const M = MESSAGES[lang];
  const optionalNumber = z
    .string()
    .trim()
    .default("")
    .refine((v) => v === "" || (/^\d+([.,]\d+)?$/.test(v) && Number(v.replace(",", ".")) < 1_000_000), M.number);

  const phone = z
    .string()
    .trim()
    .transform((v, ctx) => {
      const p = normalizePhone(v);
      if (!p) {
        ctx.addIssue({ code: "custom", message: M.phone });
        return z.NEVER;
      }
      return p;
    });
  const email = z.union([z.literal(""), z.email(M.email)]).default("");

  const contact = z.object({
    name: z.string().trim().min(3, M.name).max(100),
    company: isPublic ? z.string().trim().min(2, M.customerCompany).max(150) : z.string().trim().max(150).default(""),
    tax_no: z
      .string()
      .default("")
      .transform((v) => v.replace(/\s/g, ""))
      .refine((v) => v === "" || isValidTaxId(v), M.optionalTaxNo),
    declaration: isPublic ? z.literal("on", { error: M.customerDeclaration }) : z.string().optional(),
    phone,
    email,
    city: z.enum(ILLER, { error: M.city }),
    district: z.string().trim().max(80).default(""),
    description: z.string().trim().max(3000, M.description).default(""),
    consent: z.literal("on", { error: M.consent }),
  });

  const raf = contact.extend({
    timeline: z.enum(values(ZAMAN_SECENEKLERI), { error: M.timeline }),
    budget: optionalEnum(BUTCE_SECENEKLERI),
    rafTipi: z.enum(values(RAF_TIPLERI), { error: M.rafTipi }),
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

  const otomasyon = contact.extend({
    talepTuru: z.enum(values(OTOMASYON_TALEP_TURLERI), { error: M.talepTuru }),
    markalar: z.array(z.enum(values(MARKALAR))).max(MARKALAR.length).default([]),
    muadil: optionalEnum(MUADIL_SECENEKLERI),
    teslim: z.enum(values(TESLIM_SECENEKLERI), { error: M.teslim }),
    urunListesi: z.string().trim().max(8000, M.urunListesi).default(""),
  });

  // Ürün talebi: bireysel müşteri de olabileceği için firma adı isteğe bağlı.
  const urun = contact.extend({
    company: z.string().trim().max(150).default(""),
    urun: z.enum(values(PRODUCT_OPTIONS), { error: M.product }),
    adet: z
      .string()
      .trim()
      .refine((v) => /^\d{1,6}$/.test(v) && Number(v) >= 1, M.quantity),
    kullanim: z.enum(values(KULLANIM_SECENEKLERI), { error: M.usage }),
  });

  return { phone, email, raf, otomasyon, urun, M };
}

const schemaCache = new Map<string, ReturnType<typeof buildSchemas>>();
export function schemasFor(lang: FormLang, isPublic = true) {
  const key = `${lang}:${isPublic ? 1 : 0}`;
  let s = schemaCache.get(key);
  if (!s) {
    s = buildSchemas(lang, isPublic);
    schemaCache.set(key, s);
  }
  return s;
}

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
  taxNo: string;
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
  lang: FormLang = "tr",
  opts: { isPublic?: boolean } = {},
): { ok: true; lead: ParsedLead } | { ok: false; fieldErrors: Record<string, string> } {
  const S = schemasFor(lang, opts.isPublic ?? true);
  const schema = category === "raf" ? S.raf : category === "otomasyon" ? S.otomasyon : S.urun;
  const parsed = schema.safeParse(readForm(formData, ["markalar"]));
  if (!parsed.success) return { ok: false, fieldErrors: fieldErrorsOf(parsed.error) };

  const d = parsed.data as z.infer<typeof S.raf> & z.infer<typeof S.otomasyon> & z.infer<typeof S.urun>;
  const details: Record<string, unknown> =
    category === "raf"
      ? {
          rafTipi: d.rafTipi, depoEn: d.depoEn, depoBoy: d.depoBoy, tavan: d.tavan, paletTipi: d.paletTipi,
          paletAgirligi: d.paletAgirligi, kapasite: d.kapasite, forklift: d.forklift, montaj: d.montaj, ikinciEl: d.ikinciEl,
        }
      : category === "otomasyon"
        ? { talepTuru: d.talepTuru, markalar: d.markalar, muadil: d.muadil, teslim: d.teslim, urunListesi: d.urunListesi }
        : { urun: d.urun, adet: d.adet, kullanim: d.kullanim };
  for (const k of Object.keys(details)) {
    const v = details[k];
    if (v === "" || (Array.isArray(v) && v.length === 0)) delete details[k];
  }

  return {
    ok: true,
    lead: {
      name: d.name,
      company: d.company,
      taxNo: d.tax_no,
      phone: d.phone,
      email: d.email,
      city: d.city,
      district: d.district,
      timeline: category === "raf" ? d.timeline : category === "otomasyon" ? d.teslim : "",
      budget: category === "raf" ? d.budget : "",
      description: d.description,
      details,
    },
  };
}
