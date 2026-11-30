import { SupplierView } from "@/views/supplier";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.supplierTitle, description: t.meta.supplierDescription, alternates: pageAlternates("firmaOl") });
export default function Page() {
  return <SupplierView lang="en" />;
}
