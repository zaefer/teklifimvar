import { ogSize, renderOg } from "@/lib/og";

export const alt = "Depo rafı teklifi al: tek formla birden fazla firmadan teklif";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: "Palet rafı · Mezanin · Drive-in · Konsol", title: "Depo rafı için", highlight: "birden fazla teklif" });
}
