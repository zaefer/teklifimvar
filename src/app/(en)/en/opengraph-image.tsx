import { ogSize, renderOg } from "@/lib/og";

export const alt = "Sana Teklifim Var: one form, multiple quotes for warehouse racking and automation in Türkiye";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({ lang: "en", eyebrow: "Warehouse racking · Automation · Electrical", title: "Describe it once,", highlight: "get the best quotes." });
}
