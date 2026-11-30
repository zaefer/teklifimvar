import { TopicRoute, topicMetadata, topicStaticParams } from "@/views/topic-route";

export const dynamicParams = false;
export const generateStaticParams = () => topicStaticParams("tr", "otomasyon", "tip");

export async function generateMetadata({ params }: PageProps<"/otomasyon/[tip]">) {
  return topicMetadata("tr", "otomasyon", (await params).tip);
}

export default async function Page({ params }: PageProps<"/otomasyon/[tip]">) {
  return <TopicRoute lang="tr" category="otomasyon" slug={(await params).tip} />;
}
