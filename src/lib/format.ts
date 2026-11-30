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

/** Telefonu 10 haneye (5xxxxxxxxx / 2xxxxxxxxx) indirger; geçersizse null döner. */
export function normalizePhone(input: string): string | null {
  let d = (input ?? "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("90")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length !== 10 || !/^[2-5]/.test(d)) return null;
  return d;
}

export function formatPhone(d: string | null | undefined): string {
  if (!d) return "";
  if (d.length !== 10) return d;
  return `0${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}

export function whatsappLink(phone10: string, text?: string): string {
  const base = `https://wa.me/90${phone10}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
