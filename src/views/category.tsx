import { AsideList, CategoryLanding } from "@/components/category-landing";
import { OtomasyonForm, RafForm } from "@/components/forms/category-fields";
import { SeoContent } from "@/components/seo-content";
import { JsonLd, breadcrumbLd, faqLd, serviceLd } from "@/components/seo";
import type { LandingCategory } from "@/lib/catalog";
import { guideFor, topicsFor } from "@/lib/content";
import { getDict, pageAlternates, pagePath, type Lang } from "@/i18n";

/** Kategori sayfası (depo rafı / otomasyon), iki dilde ortak. */
export function CategoryView({ lang, category }: { lang: Lang; category: LandingCategory }) {
  const t = getDict(lang);
  const c = t.category[category];
  const path = pagePath(lang, category);
  const guide = guideFor(lang, category);
  const crumbs = [
    { name: t.common.home, path: pagePath(lang, "home") },
    { name: category === "raf" ? t.nav.raf : t.nav.otomasyon, path },
  ];
  const description = category === "raf" ? t.meta.rafDescription : t.meta.otoDescription;
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: c.eyebrow, description, path, serviceType: c.eyebrow, lang }),
          faqLd(guide.faqs),
          breadcrumbLd(crumbs),
        ]}
      />
      <CategoryLanding
        lang={lang}
        alternates={pageAlternates(category)}
        breadcrumbs={crumbs}
        eyebrow={c.eyebrow}
        title={
          <>
            {c.titleA} <span className="text-brand-400">{c.titleHighlight}</span>
            {c.titleB ? ` ${c.titleB}` : ""}
          </>
        }
        subtitle={c.subtitle}
        bullets={c.bullets}
        form={category === "raf" ? <RafForm /> : <OtomasyonForm />}
        aside={<AsideList title={c.asideTitle} items={c.aside} />}
        below={
          <SeoContent
            lang={lang}
            sections={guide.sections}
            faqs={guide.faqs}
            relatedTitle={c.related}
            related={topicsFor(lang, category).map((p) => ({ href: `${path}/${p.slug}`, label: t.common.quote(p.short) }))}
          />
        }
      />
    </>
  );
}
