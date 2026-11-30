import fs from "node:fs/promises";
import { isAdmin } from "@/lib/auth";
import { getApplicationFile } from "@/lib/leads";
import { ALLOWED_TYPES, applicationFilePath, extOf } from "@/lib/uploads";

const INLINE_OK = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf"]);

/** Tedarikçi başvuru belgesini (vergi levhası vb.) yalnızca yöneticiye gösterir. */
export async function GET(request: Request, ctx: RouteContext<"/admin/belge/[id]">) {
  if (!(await isAdmin())) return new Response("Yetkisiz", { status: 401 });
  const id = Number((await ctx.params).id);
  const file = Number.isInteger(id) ? await getApplicationFile(id) : null;
  if (!file) return new Response("Bulunamadı", { status: 404 });
  let data: Buffer;
  try {
    data = await fs.readFile(applicationFilePath(file.application_id, file.stored_name));
  } catch {
    return new Response("Dosya diskte bulunamadı", { status: 404 });
  }
  const ext = extOf(file.stored_name);
  const inline = new URL(request.url).searchParams.has("goster") && INLINE_OK.has(ext);
  return new Response(new Uint8Array(data), {
    headers: {
      "content-type": ALLOWED_TYPES[ext] ?? "application/octet-stream",
      "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(file.original_name)}`,
      "x-content-type-options": "nosniff",
      "cache-control": "private, max-age=3600",
    },
  });
}
