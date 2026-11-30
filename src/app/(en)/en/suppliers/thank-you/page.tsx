import { redirect } from "next/navigation";
import { site } from "@/config/site";
import { SupplierThanksView } from "@/views/supplier";
import { seoMeta } from "@/lib/seo-meta";
import { getDict, pageAlternates, pagePath } from "@/i18n";

const t = getDict("en");
export const metadata = seoMeta({ lang: "en", title: t.meta.supplierThanksTitle, description: t.meta.supplierDescription, alternates: pageAlternates("firmaOlThanks"), noindex: true });
export default function Page() {
  // Firma başvuruları şimdilik kapalı (src/config/site.ts → supplierSignup).
  if (!site.supplierSignup) redirect(pagePath("en", "home"));
  return <SupplierThanksView lang="en" />;
}
