import { SupplierThanksView } from "@/views/supplier";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.supplierThanksTitle, description: t.meta.supplierDescription, alternates: pageAlternates("firmaOlThanks"), noindex: true });

export default function Page() {
  return <SupplierThanksView lang="tr" />;
}
