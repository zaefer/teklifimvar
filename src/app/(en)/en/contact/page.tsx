import { ContactView } from "@/views/contact";
import { seoMeta } from "@/lib/seo-meta";
import { pageAlternates } from "@/i18n";

export const metadata = seoMeta({
  lang: "en",
  title: "Contact",
  description: "Contact Sana Teklifim Var by phone, WhatsApp or email.",
  alternates: pageAlternates("contact"),
});

export default function Page() {
  return <ContactView lang="en" />;
}
