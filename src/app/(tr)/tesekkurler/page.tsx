import { ThanksView } from "@/views/thanks";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.thanksTitle, description: t.meta.description, alternates: pageAlternates("thanks"), noindex: true });

export default async function Page({ searchParams }: PageProps<"/tesekkurler">) {
  const sp = await searchParams;
  return <ThanksView lang="tr" k={sp.k} no={sp.no} />;
}
