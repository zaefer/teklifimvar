import type { Metadata } from "next";
import { FeedbackView } from "@/views/feedback";

export const metadata: Metadata = { title: "Feedback", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: PageProps<"/en/feedback">) {
  const sp = await searchParams;
  return <FeedbackView lang="en" t={sp.t} ok={sp.ok} err={sp.err} />;
}
