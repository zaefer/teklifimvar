import { CategoryView } from "@/views/category";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.otoTitle, description: t.meta.otoDescription, alternates: pageAlternates("otomasyon") });
export default function Page() {
  return <CategoryView lang="en" category="otomasyon" />;
}
