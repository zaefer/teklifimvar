import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicLanding } from "@/components/topic-landing";
import { OTOMASYON_PAGES, findOtomasyonPage } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return OTOMASYON_PAGES.map((p) => ({ tip: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/otomasyon/[tip]">): Promise<Metadata> {
  const page = findOtomasyonPage((await params).tip);
  if (!page) return {};
  return {
    title: { absolute: page.title.length + 16 <= 65 ? `${page.title} | Teklifim Var` : page.title },
    description: page.description,
    alternates: { canonical: `/otomasyon/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/otomasyon/${page.slug}` },
  };
}

export default async function OtomasyonTopicPage({ params }: PageProps<"/otomasyon/[tip]">) {
  const page = findOtomasyonPage((await params).tip);
  if (!page) notFound();
  return <TopicLanding category="otomasyon" page={page} />;
}
