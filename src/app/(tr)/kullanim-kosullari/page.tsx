import { TermsView } from "@/views/terms";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.termsTitle, description: t.meta.termsDescription, alternates: pageAlternates("terms") });

export default function Page() {
  return <TermsView lang="tr" />;
}
