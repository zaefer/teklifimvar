import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicLanding, topicAlternates } from "@/components/topic-landing";
import { seoMeta } from "@/lib/seo-meta";
import { findTopic, topicsFor } from "@/lib/content";
import type { LandingCategory } from "@/lib/catalog";
import type { Lang } from "@/i18n";

/** Konu (alt) sayfaları için ortak rota yardımcıları. */
export function topicStaticParams(lang: Lang, category: LandingCategory, key: string) {
  return topicsFor(lang, category).map((p) => ({ [key]: p.slug }));
}

export function topicMetadata(lang: Lang, category: LandingCategory, slug: string): Metadata {
  const page = findTopic(lang, category, slug);
  if (!page) return {};
  return seoMeta({ lang, title: page.title, description: page.description, alternates: topicAlternates(lang, category, page) });
}

export function TopicRoute({ lang, category, slug }: { lang: Lang; category: LandingCategory; slug: string }) {
  const page = findTopic(lang, category, slug);
  if (!page) notFound();
  return <TopicLanding lang={lang} category={category} page={page} />;
}
