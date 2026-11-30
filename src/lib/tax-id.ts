/**
 * Türkiye vergi kimlik numarası (VKN, 10 hane) ve T.C. kimlik numarası (TCKN, 11 hane) için
 * kontrol hanesi doğrulaması. Uydurma veya hatalı yazılmış numaraları eler; numaranın
 * gerçekten bir mükellefe ait olduğunu kanıtlamaz (bunun için GİB sorgusu gerekir).
 */

export function isValidVKN(v: string): boolean {
  if (!/^\d{10}$/.test(v)) return false;
  const d = v.split("").map(Number);
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const tmp = (d[i] + (9 - i)) % 10;
    let x = (tmp * 2 ** (9 - i)) % 9;
    if (tmp !== 0 && x === 0) x = 9;
    sum += x;
  }
  return (10 - (sum % 10)) % 10 === d[9];
}

export function isValidTCKN(v: string): boolean {
  if (!/^[1-9]\d{10}$/.test(v)) return false;
  const d = v.split("").map(Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  const d10 = (((odd * 7 - even) % 10) + 10) % 10;
  const d11 = d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
  return d[9] === d10 && d[10] === d11;
}

/** Şahıs şirketleri TCKN, diğer işletmeler VKN kullanabilir. */
export function isValidTaxId(v: string): boolean {
  const s = v.replace(/\s/g, "");
  return s.length === 10 ? isValidVKN(s) : s.length === 11 ? isValidTCKN(s) : false;
}
