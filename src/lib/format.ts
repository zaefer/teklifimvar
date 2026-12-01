/** Biçimlendirme yardımcıları (sunucu ve istemcide kullanılabilir). */

const TZ = "Europe/Istanbul";

export function formatDate(iso: string | null | undefined, withTime = true): string {
  if (!iso) return "";
  const d = new Date(iso);
  return new Intl.DateTimeFormat("tr-TR", {
    timeZone: TZ,
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(d);
}

export function formatMoney(amount: number | null | undefined): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(Number(amount ?? 0));
}

/** Türkiye saatine (UTC+3, yaz saati uygulaması yok) göre bu ayın başlangıcı, ISO formatında. */
export function monthStartIso(date = new Date()): string {
  const shifted = new Date(date.getTime() + 3 * 3600_000);
  const start = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), 1) - 3 * 3600_000;
  return new Date(start).toISOString();
}

export function leadCode(id: number | string): string {
  return "TV-" + String(id).padStart(5, "0");
}

/**
 * Telefonu normalize eder.
 *  - Türkiye numaraları 10 haneye indirgenir: 5xxxxxxxxx / 2xxxxxxxxx
 *  - Yurt dışı numaralar "+" ile yazılırsa "+<ülke kodu><numara>" olarak saklanır.
 * Geçersizse null döner.
 */
export function normalizePhone(input: string): string | null {
  const raw = (input ?? "").trim();
  let d = raw.replace(/\D/g, "");
  if (raw.startsWith("00")) d = d.slice(2);
  const international = raw.startsWith("+") || raw.startsWith("00");
  if (international && !d.startsWith("90")) {
    return d.length >= 8 && d.length <= 15 ? `+${d}` : null;
  }
  if (d.length === 12 && d.startsWith("90")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length !== 10 || !/^[2-5]/.test(d)) return null;
  return d;
}

export function formatPhone(d: string | null | undefined): string {
  if (!d) return "";
  if (d.startsWith("+")) return d;
  if (d.length !== 10) return d;
  return `0${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}

/** tel: bağlantısı için uluslararası biçim. */
export function telHref(phone: string): string {
  return phone.startsWith("+") ? `tel:${phone}` : `tel:+90${phone}`;
}

export function whatsappLink(phone: string, text?: string): string {
  const digits = phone.startsWith("+") ? phone.slice(1) : `90${phone}`;
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

const MONTHS_TR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/** "2026-11" biçiminde ay anahtarı (Türkiye saatine göre). */
export function monthKey(date = new Date()): string {
  const d = new Date(date.getTime() + 3 * 3600_000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function isMonthKey(v: unknown): v is string {
  return typeof v === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(v);
}

export function monthLabel(key: string): string {
  const [y, m] = key.split("-").map(Number);
  return `${MONTHS_TR[m - 1]} ${y}`;
}

/** Ayın başlangıç ve bitişi (bitiş hariç), ISO formatında. */
export function monthRange(key: string): { from: string; to: string } {
  const [y, m] = key.split("-").map(Number);
  const from = new Date(Date.UTC(y, m - 1, 1) - 3 * 3600_000).toISOString();
  const to = new Date(Date.UTC(y, m, 1) - 3 * 3600_000).toISOString();
  return { from, to };
}

export function recentMonths(count = 12, date = new Date()): string[] {
  const [y, m] = monthKey(date).split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - i, 1));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  });
}

/** "2026-11-30" biçimindeki tarihi gösterim için "30.11.2026" yapar. */
export function formatDay(v: string | null | undefined): string {
  if (!v) return "";
  const m = v.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : v;
}

export function todayKey(date = new Date()): string {
  const d = new Date(date.getTime() + 3 * 3600_000);
  return d.toISOString().slice(0, 10);
}

/** Sitede görünen (serbest biçimli) telefon numarası için tel: bağlantısı; numara anlaşılamazsa rakamlarla. */
export function displayPhoneHref(display: string): string {
  const n = normalizePhone(display);
  return n ? telHref(n) : `tel:${display.replace(/[^\d+]/g, "")}`;
}
