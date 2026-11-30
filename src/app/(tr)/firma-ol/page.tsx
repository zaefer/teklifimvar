import { redirect } from "next/navigation";
import { site } from "@/config/site";
import { SupplierView } from "@/views/supplier";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates, pagePath } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.supplierTitle, description: t.meta.supplierDescription, alternates: pageAlternates("firmaOl") });

export default function Page() {
  // Firma başvuruları şimdilik kapalı (src/config/site.ts → supplierSignup).
  if (!site.supplierSignup) redirect(pagePath("tr", "home"));
  return <SupplierView lang="tr" />;
}
