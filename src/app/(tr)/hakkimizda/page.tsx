import { AboutView } from "@/views/about";
import { seoMeta } from "@/lib/seo-meta";
import { pageAlternates } from "@/i18n";

export const metadata = seoMeta({
  lang: "tr",
  title: "Hakkımızda",
  description: "Sana Teklifim Var nasıl çalışır, nasıl para kazanır ve kim tarafından işletilir? Ücretsiz, bağlayıcı olmayan teklif aracılık hizmeti.",
  alternates: pageAlternates("about"),
});

export default function Page() {
  return <AboutView lang="tr" />;
}
