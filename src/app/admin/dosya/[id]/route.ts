import fs from "node:fs/promises";
import { isAdmin } from "@/lib/auth";
import { getAttachment } from "@/lib/leads";
import { ALLOWED_TYPES, attachmentPath, extOf } from "@/lib/uploads";

const INLINE_OK = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf"]);

export async function GET(request: Request, ctx: RouteContext<"/admin/dosya/[id]">) {
  if (!(await isAdmin())) return new Response("Yetkisiz", { status: 401 });
  const id = Number((await ctx.params).id);
  const att = Number.isInteger(id) ? await getAttachment(id) : null;
  if (!att) return new Response("Bulunamadı", { status: 404 });
  let data: Buffer;
  try {
    data = await fs.readFile(attachmentPath(att.lead_id, att.stored_name));
  } catch {
    return new Response("Dosya diskte bulunamadı", { status: 404 });
  }
  const ext = extOf(att.stored_name);
  const inline = new URL(request.url).searchParams.has("goster") && INLINE_OK.has(ext);
  const filename = encodeURIComponent(att.original_name);
  return new Response(new Uint8Array(data), {
    headers: {
      "content-type": ALLOWED_TYPES[ext] ?? "application/octet-stream",
      "content-disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${filename}`,
      "x-content-type-options": "nosniff",
      "cache-control": "private, max-age=3600",
    },
  });
}
