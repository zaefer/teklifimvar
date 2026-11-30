import "../globals.css";
import { RootDocument, rootMetadata, rootViewport } from "@/views/root";

export const metadata = rootMetadata("tr");
export const viewport = rootViewport;

export default function TurkishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="tr">{children}</RootDocument>;
}
