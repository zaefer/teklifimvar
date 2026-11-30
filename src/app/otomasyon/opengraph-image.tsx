import { ogSize, renderOg } from "@/lib/og";

export const alt = "Otomasyon ve elektrik malzemesi teklifi al";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ eyebrow: "PLC · Sürücü · Pano · SCADA", title: "Otomasyon için", highlight: "karşılaştırmalı teklif" });
}
