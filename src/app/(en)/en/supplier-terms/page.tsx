import { site } from "@/config/site";
import { SupplierTermsView } from "@/views/supplier-terms";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.supplierTermsTitle, description: t.meta.supplierTermsDescription, alternates: pageAlternates("supplierTerms"), noindex: !site.supplierSignup });

export default function Page() {
  return <SupplierTermsView lang="en" />;
}
