import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/** Paylaşım görselleri (WhatsApp, LinkedIn, Google) için ortak tasarım. */

export const ogSize = { width: 1200, height: 630 };

async function fonts() {
  const dir = path.join(process.cwd(), "src/assets/fonts");
  const load = (f: string) => readFile(path.join(dir, f));
  const [l500, le500, l800, le800] = await Promise.all([
    load("urbanist-latin-500-normal.woff"),
    load("urbanist-latin-ext-500-normal.woff"),
    load("urbanist-latin-800-normal.woff"),
    load("urbanist-latin-ext-800-normal.woff"),
  ]);
  return [
    { name: "Urbanist", data: l500, weight: 500 as const, style: "normal" as const },
    { name: "Urbanist", data: le500, weight: 500 as const, style: "normal" as const },
    { name: "Urbanist", data: l800, weight: 800 as const, style: "normal" as const },
    { name: "Urbanist", data: le800, weight: 800 as const, style: "normal" as const },
  ];
}

function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="8" fill="#ff7a1f" />
      <path
        d="M8 10.5A2.5 2.5 0 0 1 10.5 8h11A2.5 2.5 0 0 1 24 10.5v7a2.5 2.5 0 0 1-2.5 2.5H15l-4.6 3.6c-.5.4-1.4.1-1.4-.6V20a2.5 2.5 0 0 1-1-2v-7.5Z"
        fill="#0d1838"
      />
      <path d="m12.5 14 2.4 2.4 4.6-4.8" stroke="#ff7a1f" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CHIPS = { tr: ["Ücretsiz", "Bağlayıcı değil", "En fazla 3 firma"], en: ["Free", "Non-binding", "Up to 3 suppliers"] };

export async function renderOg({ eyebrow, title, highlight, lang = "tr" }: { eyebrow: string; title: string; highlight?: string; lang?: "tr" | "en" }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(900px 500px at 90% -10%, rgba(255,122,31,0.35), transparent 60%), #070e24",
          color: "white",
          fontFamily: "Urbanist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Mark size={64} />
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800 }}>
            Sana Teklifim<span style={{ color: "#ff8a3d" }}>Var</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#ffcda8", marginBottom: 18 }}>{eyebrow}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>
            <span>{title}</span>
            {highlight ? <span style={{ color: "#ff8a3d" }}>{highlight}</span> : null}
          </div>
        </div>
        <div style={{ display: "flex", gap: 36, fontSize: 28, fontWeight: 500, color: "#c7d2ea" }}>
          {CHIPS[lang].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <svg width="26" height="26" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="11" fill="none" stroke="#ff8a3d" strokeWidth="2" />
                <path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="#ff8a3d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}

/** Kare logo (Google ve yapılandırılmış veri için PNG). */
export function renderLogo(size = 512) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
        <Mark size={size} />
      </div>
    ),
    { width: size, height: size },
  );
}
