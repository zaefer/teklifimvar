import { CategoryView } from "@/views/category";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.rafTitle, description: t.meta.rafDescription, alternates: pageAlternates("raf") });

export default function Page() {
  return <CategoryView lang="tr" category="raf" />;
}
