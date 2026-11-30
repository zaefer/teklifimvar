import { redirect } from "next/navigation";
import { site } from "@/config/site";
import { SupplierThanksView } from "@/views/supplier";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates, pagePath } from "@/i18n";

const t = getDict("tr");
export const metadata = seoMeta({ lang: "tr", title: t.meta.supplierThanksTitle, description: t.meta.supplierDescription, alternates: pageAlternates("firmaOlThanks"), noindex: true });

export default function Page() {
  // Firma başvuruları şimdilik kapalı (src/config/site.ts → supplierSignup).
  if (!site.supplierSignup) redirect(pagePath("tr", "home"));
  return <SupplierThanksView lang="tr" />;
}
