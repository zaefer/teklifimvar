import { TopicRoute, topicMetadata, topicStaticParams } from "@/views/topic-route";

export const dynamicParams = false;
export const generateStaticParams = () => topicStaticParams("tr", "raf", "tip");

export async function generateMetadata({ params }: PageProps<"/depo-rafi/[tip]">) {
  return topicMetadata("tr", "raf", (await params).tip);
}

export default async function Page({ params }: PageProps<"/depo-rafi/[tip]">) {
  return <TopicRoute lang="tr" category="raf" slug={(await params).tip} />;
}
