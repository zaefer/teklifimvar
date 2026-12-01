import { ContactView } from "@/views/contact";
import { seoMeta } from "@/lib/seo-meta";
import { pageAlternates } from "@/i18n";

export const metadata = seoMeta({
  lang: "tr",
  title: "İletişim",
  description: "Sana Teklifim Var iletişim bilgileri: telefon, WhatsApp, e-posta ve adres.",
  alternates: pageAlternates("contact"),
});

export default function Page() {
  return <ContactView lang="tr" />;
}
