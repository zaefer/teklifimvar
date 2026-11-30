import { AsideList, CategoryLanding } from "@/components/category-landing";
import { OtomasyonForm, RafForm } from "@/components/forms/category-fields";
import { SeoContent } from "@/components/seo-content";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/seo";
import { CATEGORIES, type CategoryKey } from "@/lib/catalog";
import { OTOMASYON_PAGES, RAF_PAGES, type TopicPage } from "@/lib/content";

/** Raf tipi / otomasyon hizmeti alt sayfası: reklam ve arama için ayrı açılış sayfası. */
export function TopicLanding({ category, page }: { category: CategoryKey; page: TopicPage }) {
  const parent = CATEGORIES[category];
  const path = `${parent.path}/${page.slug}`;
  const crumbs = [
    { name: "Ana sayfa", path: "/" },
    { name: parent.label, path: parent.path },
    { name: page.short, path },
  ];
  const siblings = (category === "raf" ? RAF_PAGES : OTOMASYON_PAGES).filter((p) => p.slug !== page.slug);
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: page.title, description: page.description, path, serviceType: `${page.short} teklif toplama` }),
          faqLd(page.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
      <CategoryLanding
        breadcrumbs={crumbs}
        eyebrow={page.eyebrow}
        title={
          <>
            {page.h1} <span className="text-brand-400">{page.h1Highlight}</span>
          </>
        }
        subtitle={page.intro}
        bullets={page.bullets}
        form={category === "raf" ? <RafForm defaultRafTipi={page.preset} /> : <OtomasyonForm defaultTalepTuru={page.preset} />}
        aside={
          <AsideList
            title={page.sections[0]?.h ?? "Bilgi"}
            items={(page.sections[0]?.items ?? []).slice(0, 4).map((t) => ({ t, d: "" }))}
          />
        }
        below={
          <SeoContent
            sections={page.sections.slice(1)}
            faqs={page.faqs}
            relatedTitle={category === "raf" ? "Diğer raf tipleri" : "Diğer otomasyon hizmetleri"}
            related={[
              ...siblings.map((p) => ({ href: `${parent.path}/${p.slug}`, label: `${p.short} teklifi` })),
              { href: parent.path, label: `Tüm ${parent.label.toLowerCase()} talepleri` },
            ]}
          />
        }
      />
    </>
  );
}
