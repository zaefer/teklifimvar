import { ThanksView } from "@/views/thanks";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.thanksTitle, description: t.meta.description, alternates: pageAlternates("thanks"), noindex: true });
export default async function Page({ searchParams }: PageProps<"/en/thank-you">) {
  const sp = await searchParams;
  return <ThanksView lang="en" k={sp.k} no={sp.no} />;
}
