import { TermsView } from "@/views/terms";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.termsTitle, description: t.meta.termsDescription, alternates: pageAlternates("terms") });

export default function Page() {
  return <TermsView lang="en" />;
}
