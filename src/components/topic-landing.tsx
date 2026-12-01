import { AsideList, CategoryLanding } from "@/components/category-landing";
import { OtomasyonForm, RafForm } from "@/components/forms/category-fields";
import { SeoContent } from "@/components/seo-content";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/seo";
import type { LandingCategory } from "@/lib/catalog";
import { topicsFor, type TopicPage } from "@/lib/content";
import { getDict, pagePath, type Alternates, type Lang } from "@/i18n";

/** Bir konunun iki dildeki adresleri. */
export function topicAlternates(lang: Lang, category: LandingCategory, page: TopicPage): Alternates {
  const other: Lang = lang === "tr" ? "en" : "tr";
  return {
    [lang]: `${pagePath(lang, category)}/${page.slug}`,
    [other]: `${pagePath(other, category)}/${page.pair}`,
  } as Alternates;
}

/** Raf tipi / otomasyon hizmeti alt sayfası: reklam ve arama için ayrı açılış sayfası. */
export function TopicLanding({ lang = "tr", category, page }: { lang?: Lang; category: LandingCategory; page: TopicPage }) {
  const t = getDict(lang);
  const c = t.category[category];
  const parentPath = pagePath(lang, category);
  const path = `${parentPath}/${page.slug}`;
  const crumbs = [
    { name: t.common.home, path: pagePath(lang, "home") },
    { name: category === "raf" ? t.nav.raf : t.nav.otomasyon, path: parentPath },
    { name: page.short, path },
  ];
  const siblings = topicsFor(lang, category).filter((p) => p.slug !== page.slug);
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: page.title, description: page.description, path, serviceType: page.short, lang }),
          faqLd(page.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
      <CategoryLanding
        lang={lang}
        alternates={topicAlternates(lang, category, page)}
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
        aside={<AsideList title={page.sections[0]?.h ?? ""} items={(page.sections[0]?.items ?? []).slice(0, 4).map((x) => ({ t: x, d: "" }))} />}
        below={
          <SeoContent
            lang={lang}
            sections={page.sections.slice(1)}
            faqs={page.faqs}
            relatedTitle={c.otherTopics}
            related={[...siblings.map((p) => ({ href: `${parentPath}/${p.slug}`, label: t.common.quote(p.short) })), { href: parentPath, label: c.all }]}
          />
        }
      />
    </>
  );
}
