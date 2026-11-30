import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopicLanding } from "@/components/topic-landing";
import { RAF_PAGES, findRafPage } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return RAF_PAGES.map((p) => ({ tip: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/depo-rafi/[tip]">): Promise<Metadata> {
  const page = findRafPage((await params).tip);
  if (!page) return {};
  return {
    title: { absolute: page.title.length + 16 <= 65 ? `${page.title} | Teklifim Var` : page.title },
    description: page.description,
    alternates: { canonical: `/depo-rafi/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/depo-rafi/${page.slug}` },
  };
}

export default async function RafTopicPage({ params }: PageProps<"/depo-rafi/[tip]">) {
  const page = findRafPage((await params).tip);
  if (!page) notFound();
  return <TopicLanding category="raf" page={page} />;
}
