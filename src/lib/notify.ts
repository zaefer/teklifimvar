import "server-only";
import nodemailer from "nodemailer";
import { envValue } from "@/config/env-value";

/**
 * Yeni talep / başvuru bildirimleri. Ayarlanmamış kanallar sessizce atlanır.
 *  - Telegram: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID — yalnızca kişisel veri içermeyen kısa özet gider (KVKK).
 *  - E-posta: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL_TO (isteğe bağlı SMTP_FROM) — tam metin.
 */
export async function notifyAdmin({ subject, full, brief }: { subject: string; full: string; brief: string }) {
  const results = await Promise.allSettled([sendTelegram(`${subject}\n\n${brief}`), sendEmail(subject, full)]);
  for (const r of results) {
    if (r.status === "rejected") console.error("[bildirim] gönderilemedi:", r.reason);
  }
}

async function sendTelegram(text: string) {
  const token = envValue(process.env.TELEGRAM_BOT_TOKEN);
  const chatId = envValue(process.env.TELEGRAM_CHAT_ID);
  if (!token || !chatId) return;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4000), disable_web_page_preview: true }),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);
}

async function sendEmail(subject: string, text: string) {
  const [SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL_TO, SMTP_FROM] = [
    process.env.SMTP_HOST, process.env.SMTP_PORT, process.env.SMTP_USER,
    process.env.SMTP_PASS, process.env.NOTIFY_EMAIL_TO, process.env.SMTP_FROM,
  ].map(envValue);
  if (!SMTP_HOST || !NOTIFY_EMAIL_TO) return;
  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });
  await transport.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: NOTIFY_EMAIL_TO,
    subject,
    text,
  });
}
