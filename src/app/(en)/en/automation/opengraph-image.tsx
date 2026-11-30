import { ogSize, renderOg } from "@/lib/og";

export const alt = "Automation and electrical components quotes in Türkiye";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ lang: "en", eyebrow: "PLC · Drives · Panels · SCADA", title: "Automation:", highlight: "compare quotes" });
}
