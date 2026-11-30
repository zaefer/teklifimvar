import { TopicRoute, topicMetadata, topicStaticParams } from "@/views/topic-route";

export const dynamicParams = false;
export const generateStaticParams = () => topicStaticParams("en", "raf", "type");

export async function generateMetadata({ params }: PageProps<"/en/warehouse-racking/[type]">) {
  return topicMetadata("en", "raf", (await params).type);
}

export default async function Page({ params }: PageProps<"/en/warehouse-racking/[type]">) {
  return <TopicRoute lang="en" category="raf" slug={(await params).type} />;
}
