import "server-only";
import crypto from "node:crypto";
import { envValue } from "@/config/env-value";

/** Müşteri geri bildirim bağlantısı için imzalı belirteç: "<talepId>.<imza>". Tahmin edilemez, talep numarasıyla eşleşir. */

function key(): string {
  // Oturum anahtarından türetilir; ayrı bir ayar gerekmez.
  return `geri-bildirim:${envValue(process.env.SESSION_SECRET)}`;
}

export function feedbackToken(leadId: number): string {
  const sig = crypto.createHmac("sha256", key()).update(`fb.${leadId}`).digest("base64url").slice(0, 24);
  return `${leadId}.${sig}`;
}

export function verifyFeedbackToken(token: unknown): number | null {
  if (typeof token !== "string" || !/^\d+\.[\w-]{24}$/.test(token)) return null;
  const id = Number(token.split(".")[0]);
  const expected = feedbackToken(id);
  const a = Buffer.from(expected), b = Buffer.from(token);
  return a.length === b.length && crypto.timingSafeEqual(a, b) ? id : null;
}
