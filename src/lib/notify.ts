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

function smtpSettings() {
  const [host, port, user, pass, from, notifyTo] = [
    process.env.SMTP_HOST, process.env.SMTP_PORT, process.env.SMTP_USER,
    process.env.SMTP_PASS, process.env.SMTP_FROM, process.env.NOTIFY_EMAIL_TO,
  ].map(envValue);
  return { host, port: Number(port) || 587, user, pass, from: from || user, notifyTo };
}

/** E-posta gönderilebilir mi (SMTP sunucusu ve gönderen adresi ayarlı mı)? */
export function smtpConfigured(): boolean {
  const s = smtpSettings();
  return Boolean(s.host && s.from);
}

export type MailAttachment = { filename: string; path: string };

/** Genel e-posta gönderimi (firmalara iletilen talepler ve yönetici bildirimleri). */
export async function sendMail(msg: { to: string; subject: string; text: string; replyTo?: string; attachments?: MailAttachment[] }) {
  const s = smtpSettings();
  if (!s.host || !s.from) throw new Error("SMTP ayarlı değil (SMTP_HOST, SMTP_FROM / SMTP_USER).");
  const transport = nodemailer.createTransport({
    host: s.host,
    port: s.port,
    secure: s.port === 465,
    auth: s.user ? { user: s.user, pass: s.pass } : undefined,
  });
  await transport.sendMail({ from: s.from, to: msg.to, subject: msg.subject, text: msg.text, replyTo: msg.replyTo, attachments: msg.attachments });
}

async function sendEmail(subject: string, text: string) {
  const s = smtpSettings();
  if (!s.host || !s.notifyTo) return;
  await sendMail({ to: s.notifyTo, subject, text });
}
