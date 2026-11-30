/**
 * Ortam değişkeni değerini temizler. Hostinger boş değer kabul etmediği için
 * kullanılmayan değişkenlere "." veya "-" yazılabilir; bunlar boş sayılır.
 * NEXT_PUBLIC_* değerlerinin derlemede sayfalara yazılabilmesi için çağıran taraf
 * `process.env.NEXT_PUBLIC_X` biçiminde doğrudan erişip sonucu buraya vermelidir.
 */
export function envValue(v: string | undefined): string {
  const s = (v ?? "").trim();
  return s === "." || s === "-" || s === "_" ? "" : s;
}
