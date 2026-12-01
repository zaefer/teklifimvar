import "server-only";
import { leadsDueForFollowup } from "./leads";
import { sendFollowup } from "./customer-mail";
import { smtpConfigured } from "./notify";

/**
 * Sunucu açıkken saatte bir çalışan arka plan işleri (instrumentation.ts başlatır).
 * Şimdilik: firmaya iletileli 7 gün olan taleplerin müşterisine "Teklif aldınız mı?" e-postası.
 */

const HOUR = 60 * 60 * 1000;
const g = globalThis as unknown as { __stvScheduler?: boolean };

export async function runFollowups(): Promise<number> {
  if (!smtpConfigured()) return 0;
  let sent = 0;
  for (const lead of await leadsDueForFollowup()) {
    try {
      if (await sendFollowup(lead)) sent++;
    } catch (err) {
      console.error(`[zamanlayıcı] ${lead.code} geri bildirim e-postası gönderilemedi:`, err);
    }
  }
  if (sent) console.log(`[zamanlayıcı] ${sent} geri bildirim e-postası gönderildi`);
  return sent;
}

export function startScheduler() {
  if (g.__stvScheduler) return;
  g.__stvScheduler = true;
  const tick = () => runFollowups().catch((err) => console.error("[zamanlayıcı] hata:", err));
  setTimeout(tick, 60_000).unref(); // açılıştan 1 dakika sonra ilk tur
  setInterval(tick, HOUR).unref();
}
