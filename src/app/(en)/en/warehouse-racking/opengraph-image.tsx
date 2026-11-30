import { ogSize, renderOg } from "@/lib/og";

export const alt = "Warehouse racking quotes in Türkiye";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ lang: "en", eyebrow: "Pallet racking · Mezzanine · Drive-in · Cantilever", title: "Warehouse racking:", highlight: "multiple quotes" });
}
