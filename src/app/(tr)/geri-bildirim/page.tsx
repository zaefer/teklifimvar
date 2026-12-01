import type { Metadata } from "next";
import { FeedbackView } from "@/views/feedback";

export const metadata: Metadata = { title: "Geri bildirim", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: PageProps<"/geri-bildirim">) {
  const sp = await searchParams;
  return <FeedbackView lang="tr" t={sp.t} ok={sp.ok} err={sp.err} />;
}
