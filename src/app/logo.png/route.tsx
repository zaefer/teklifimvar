import { renderLogo } from "@/lib/og";

export const dynamic = "force-static";

export function GET() {
  return renderLogo(512);
}
