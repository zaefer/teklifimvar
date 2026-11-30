import { HomeView } from "@/views/home";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.homeTitle, description: t.meta.description, alternates: pageAlternates("home") });

export default function Page() {
  return <HomeView lang="tr" />;
}
