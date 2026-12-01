import type { Metadata } from "next";
import { PitchView } from "@/views/pitch";

// Firmalara bağlantıyla gönderilir; menüde ve site haritasında yoktur, arama motorlarına kapalıdır.
export const metadata: Metadata = {
  title: "Firmalar için: gerçek talepler, yalnızca gerçek talebe ödeme",
  description: "Depo rafı ve otomasyon firmaları için talep iletimi: sadece gerçek talebe ödeme, geçersiz talep ücretsiz, en fazla 3 firma.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PitchView />;
}
