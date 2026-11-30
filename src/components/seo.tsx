import { site } from "@/config/site";
import type { Faq } from "@/lib/content";

/** Arama motorları ve yapay zekâ için yapılandırılmış veri (JSON-LD). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // `<` karakteri kaçırılır; içerik koda dönüşemez.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const ORG_ID = `${site.url}/#organization`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: `${site.url}/logo.png`,
    email: site.email,
    description: site.description,
    areaServed: { "@type": "Country", name: "Türkiye" },
    ...(site.phone ? { telephone: site.phone } : {}),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: ["tr-TR", "en"],
    publisher: { "@id": ORG_ID },
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; serviceType: string; lang?: "tr" | "en" }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    inLanguage: opts.lang === "en" ? "en" : "tr-TR",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Türkiye" },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
      description: opts.lang === "en" ? "Getting quotes is free." : "Teklif almak ücretsizdir.",
    },
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}
