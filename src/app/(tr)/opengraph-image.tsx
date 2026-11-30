import { ogSize, renderOg } from "@/lib/og";

export const alt = "Sana Teklifim Var: depo rafı ve otomasyon için tek formla birden fazla teklif";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: "Depo rafı · Otomasyon · Elektrik", title: "Bir kez anlatın,", highlight: "teklifler size gelsin." });
}
