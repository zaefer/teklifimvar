import { AboutView } from "@/views/about";
import { seoMeta } from "@/lib/seo-meta";
import { pageAlternates } from "@/i18n";

export const metadata = seoMeta({
  lang: "en",
  title: "About us",
  description: "How Sana Teklifim Var works, how it makes money and who runs it. A free, non-binding quote-matching service.",
  alternates: pageAlternates("about"),
});

export default function Page() {
  return <AboutView lang="en" />;
}
