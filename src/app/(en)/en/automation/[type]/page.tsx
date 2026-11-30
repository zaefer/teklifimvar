import { TopicRoute, topicMetadata, topicStaticParams } from "@/views/topic-route";

export const dynamicParams = false;
export const generateStaticParams = () => topicStaticParams("en", "otomasyon", "type");

export async function generateMetadata({ params }: PageProps<"/en/automation/[type]">) {
  return topicMetadata("en", "otomasyon", (await params).type);
}

export default async function Page({ params }: PageProps<"/en/automation/[type]">) {
  return <TopicRoute lang="en" category="otomasyon" slug={(await params).type} />;
}
