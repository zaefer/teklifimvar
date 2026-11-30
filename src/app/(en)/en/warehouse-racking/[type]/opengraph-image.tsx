import { ogSize, renderOg } from "@/lib/og";
import { findTopic, topicsFor } from "@/lib/content";

export const alt = "Sana Teklifim Var";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return topicsFor("en", "raf").map((p) => ({ type: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ type: string }> }) {
  const page = findTopic("en", "raf", (await params).type);
  return renderOg({ lang: "en", eyebrow: page?.eyebrow ?? "Sana Teklifim Var", title: page?.h1 ?? "One form,", highlight: page?.h1Highlight ?? "multiple quotes" });
}
