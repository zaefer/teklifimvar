import { SupplierTermsView } from "@/views/supplier-terms";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.supplierTermsTitle, description: t.meta.supplierTermsDescription, alternates: pageAlternates("supplierTerms") });

export default function Page() {
  return <SupplierTermsView lang="tr" />;
}
