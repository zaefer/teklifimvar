import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { DATA_DIR } from "./db";
import { ALLOWED_TYPES, MAX_FILES, MAX_FILE_SIZE, MAX_TOTAL_SIZE, extOf } from "./upload-rules";

export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

export { ALLOWED_TYPES, extOf };

const FILE_MESSAGES = {
  tr: {
    tooMany: (n: number) => `En fazla ${n} dosya yükleyebilirsiniz.`,
    badType: (name: string) => `"${name}" dosya türü desteklenmiyor. Fotoğraf, PDF, Excel, Word veya DWG/DXF yükleyebilirsiniz.`,
    tooBig: (name: string) => `"${name}" 10 MB'tan büyük.`,
    total: "Dosyaların toplam boyutu 25 MB'ı geçmemeli.",
  },
  en: {
    tooMany: (n: number) => `You can upload up to ${n} files.`,
    badType: (name: string) => `"${name}" is not a supported file type. You can upload photos, PDF, Excel, Word or DWG/DXF files.`,
    tooBig: (name: string) => `"${name}" is larger than 10 MB.`,
    total: "The total size of the files must not exceed 25 MB.",
  },
};

/** Formdan gelen dosyaları süzer ve doğrular. Hata varsa açıklamasını döner. */
export function pickFiles(formData: FormData, field = "dosyalar", lang: "tr" | "en" = "tr"): { files: File[]; error?: string } {
  const M = FILE_MESSAGES[lang];
  const files = formData
    .getAll(field)
    .filter((f): f is File => typeof f === "object" && f !== null && "size" in f && (f as File).size > 0);
  if (files.length > MAX_FILES) return { files: [], error: M.tooMany(MAX_FILES) };
  let total = 0;
  for (const f of files) {
    if (!ALLOWED_TYPES[extOf(f.name)]) return { files: [], error: M.badType(f.name) };
    if (f.size > MAX_FILE_SIZE) return { files: [], error: M.tooBig(f.name) };
    total += f.size;
  }
  if (total > MAX_TOTAL_SIZE) return { files: [], error: M.total };
  return { files };
}

export async function saveFiles(leadId: number, files: File[]) {
  if (files.length === 0) return [];
  const dir = path.join(UPLOAD_DIR, String(leadId));
  await fs.mkdir(dir, { recursive: true });
  const saved: { originalName: string; storedName: string; size: number }[] = [];
  for (const f of files) {
    const storedName = crypto.randomUUID() + extOf(f.name);
    await fs.writeFile(path.join(dir, storedName), Buffer.from(await f.arrayBuffer()));
    saved.push({ originalName: f.name.slice(0, 200), storedName, size: f.size });
  }
  return saved;
}

/** Tedarikçi başvuru belgelerini kaydeder (uploads/basvuru-<id>/). */
export async function saveApplicationFiles(applicationId: number, files: File[]) {
  if (files.length === 0) return [];
  const dir = path.join(UPLOAD_DIR, `basvuru-${applicationId}`);
  await fs.mkdir(dir, { recursive: true });
  const saved: { originalName: string; storedName: string; size: number }[] = [];
  for (const f of files) {
    const storedName = crypto.randomUUID() + extOf(f.name);
    await fs.writeFile(path.join(dir, storedName), Buffer.from(await f.arrayBuffer()));
    saved.push({ originalName: f.name.slice(0, 200), storedName, size: f.size });
  }
  return saved;
}

export function applicationFilePath(applicationId: number, storedName: string): string {
  return path.join(UPLOAD_DIR, `basvuru-${applicationId}`, path.basename(storedName));
}

export function attachmentPath(leadId: number, storedName: string): string {
  // storedName her zaman uuid + uzantı; yine de yol dışına çıkmayı engelle.
  return path.join(UPLOAD_DIR, String(leadId), path.basename(storedName));
}

export async function deleteLeadFiles(leadId: number) {
  await fs.rm(path.join(UPLOAD_DIR, String(leadId)), { recursive: true, force: true });
}
