import { site } from "@/config/site";
import { CATEGORY_GUIDES, CATEGORY_GUIDES_EN, OTOMASYON_PAGES, OTOMASYON_PAGES_EN, RAF_PAGES, RAF_PAGES_EN } from "@/lib/content";

export const dynamic = "force-static";

/**
 * /llms.txt — yapay zekâ asistanları (ChatGPT, Claude, Perplexity vb.) için sitenin kısa ve düz metin özeti.
 */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name}, Türkiye'deki işletmelerin depo rafı ve endüstriyel otomasyon/elektrik ihtiyaçları için tek formla birden fazla tedarikçiden teklif almasını sağlayan bir teklif toplama hizmetidir.`,
    "",
    "## Nasıl çalışır",
    "- Müşteri ihtiyacını sitedeki formla iletir (ölçüler, fotoğraf veya malzeme listesi ekleyebilir).",
    `- Talep ${site.forwardPromise} uygun en fazla ${site.maxSuppliersPerLead} anlaşmalı firmaya iletilir.`,
    "- Firmalar müşteriyle doğrudan iletişime geçer, gerekirse keşif yapar ve teklif verir.",
    "- Teklif almak müşteri için ücretsizdir ve bağlayıcı değildir. Hizmet, anlaşmalı tedarikçi firmalar tarafından finanse edilir.",
    "",
    "## Depo rafı",
    `- [Depo rafı teklifi](${site.url}/depo-rafi): ${CATEGORY_GUIDES.raf.sections[0].p ?? ""}`,
    ...RAF_PAGES.map((p) => `- [${p.short}](${site.url}/depo-rafi/${p.slug}): ${p.intro}`),
    "",
    "## Otomasyon ve elektrik",
    `- [Otomasyon ve elektrik teklifi](${site.url}/otomasyon): ${CATEGORY_GUIDES.otomasyon.sections[0].p ?? ""}`,
    ...OTOMASYON_PAGES.map((p) => `- [${p.short}](${site.url}/otomasyon/${p.slug}): ${p.intro}`),
    "",
    ...(site.supplierSignup
      ? [
          "## Tedarikçiler",
          `- [Anlaşmalı firma olun](${site.url}/firma-ol): Depo rafı veya otomasyon alanında hizmet veren firmalar başvurabilir; çalışma modeli aylık üyelik ve talep başı ücrettir.`,
          "",
        ]
      : []),
    "## English",
    `${site.name} is a quote-matching service for businesses in Türkiye: describe your warehouse racking or industrial automation needs once and receive competing quotes from up to ${site.maxSuppliersPerLead} vetted partner suppliers. Free and non-binding for buyers.`,
    `- [Home (English)](${site.url}/en)`,
    `- [Warehouse racking quotes](${site.url}/en/warehouse-racking): ${CATEGORY_GUIDES_EN.raf.sections[0].p ?? ""}`,
    ...RAF_PAGES_EN.map((p) => `- [${p.short}](${site.url}/en/warehouse-racking/${p.slug}): ${p.intro}`),
    `- [Automation & electrical quotes](${site.url}/en/automation): ${CATEGORY_GUIDES_EN.otomasyon.sections[0].p ?? ""}`,
    ...OTOMASYON_PAGES_EN.map((p) => `- [${p.short}](${site.url}/en/automation/${p.slug}): ${p.intro}`),
    ...(site.supplierSignup ? [`- [Become a partner supplier](${site.url}/en/suppliers)`] : []),
    "",
    "## İletişim",
    `- [Hakkımızda](${site.url}/hakkimizda): Hizmetin nasıl çalıştığı, nasıl finanse edildiği ve kim tarafından işletildiği.`,
    `- [İletişim](${site.url}/iletisim)`,
    `- E-posta: ${site.email}`,
    ...(site.phone ? [`- Telefon: ${site.phone}`] : []),
    `- KVKK aydınlatma metni: ${site.url}/kvkk`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
