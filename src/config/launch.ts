import { envValue } from "./env-value";

/**
 * "Çok yakında" ekranı. Açıkken ziyaretçiler yalnızca bu ekranı görür; panele giriş yapmış
 * yönetici gerçek siteyi görmeye devam eder (canlı adreste test için).
 *
 * Hostinger'da `COMING_SOON` ortam değişkeniyle değiştirilir (değiştirince yeniden deploy edin):
 *   COMING_SOON=1  → "Çok yakında" ekranı
 *   COMING_SOON=0  → site herkese açık
 * Değişken yoksa (ya da "." ise) aşağıdaki varsayılan geçerlidir.
 */
const DEFAULT_COMING_SOON = true;

export function comingSoonEnabled(): boolean {
  const v = envValue(process.env.COMING_SOON).toLocaleLowerCase("tr");
  if (["1", "true", "on", "evet"].includes(v)) return true;
  if (["0", "false", "off", "hayır", "hayir"].includes(v)) return false;
  return DEFAULT_COMING_SOON;
}

export const COMING_SOON_PATH = "/yakinda";
