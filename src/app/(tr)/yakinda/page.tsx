import type { Metadata } from "next";
import { ComingSoonView } from "@/views/coming-soon";
import { site } from "@/config/site";

// Her istekte üretilir: önbelleğe alınıp site açıldıktan sonra gösterilmesin.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: `Çok yakında · ${site.name}` },
  description:
    "Depo rafı, endüstriyel otomasyon ve elektrik ihtiyacınızı bir kez anlatın; anlaşmalı firmalardan karşılaştırmalı teklif alın. Çok yakında sizlerle.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ComingSoonView />;
}
