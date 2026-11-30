import { PrivacyView } from "@/views/privacy";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.privacyTitle, description: t.meta.description, alternates: pageAlternates("kvkk") });
export default function Page() {
  return <PrivacyView lang="en" />;
}
