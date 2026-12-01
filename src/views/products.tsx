import Link from "next/link";
import { ArrowDown, ArrowRight, BadgeCheck, ChevronRight, CircleCheck, Clock, Info, ShieldCheck, Store } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ProductGallery } from "@/components/product-gallery";
import { ProductForm } from "@/components/forms/category-fields";
import { site } from "@/config/site";
import { PRODUCTS, PRODUCT_GROUPS, type Product } from "@/lib/products";

/** Ürünler yalnızca Türkçe sayfalardır; dil seçicide İngilizce ana sayfaya gider. */
const ALTS = (path: string) => ({ tr: path, en: "/en" });

const groupId = (g: string) =>
  g
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i").replace(/ş/g, "s").replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-");

/** Satıcı ve teklif sürecinin açıklaması (müşteri kiminle alışveriş yapacağını bilsin). */
function SellerNote({ p }: { p: Product }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-ink-900">
        <Store className="h-4 w-4 text-slate-500" aria-hidden /> Satıcı: anlaşmalı tedarikçimiz
      </p>
      <p className="mt-2 leading-relaxed">
        Talebiniz satıcı firmaya iletilir; satıcı sizi arayarak fiyat teklifi verir. Satıcının adı, talebiniz iletildiğinde size
        e-postayla bildirilir. Satış, ödeme, kargo, iade ve fatura satıcıya aittir. Teklif almak ücretsizdir ve sizi satın almaya bağlamaz.
      </p>
    </div>
  );
}

export function ProductsView() {
  return (
    <PublicShell lang="tr" alternates={ALTS("/urunler")}>
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <p className="text-sm font-bold tracking-wide text-brand-300 uppercase">Ürünler</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Anlaşmalı firmalarımızdan seçtiklerimiz</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-200">
            Beğendiğiniz ürün için ücretsiz teklif isteyin; talebinizi satıcıya iletelim, satıcı sizi arayıp fiyat versin. İşletmeler
            için toplu alımlarda adet arttıkça fiyat avantajı sağlanabilir.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Ürün grupları" className="flex flex-wrap gap-2">
          {PRODUCT_GROUPS.map((g) => (
            <a
              key={g}
              href={`#${groupId(g)}`}
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink-800 ring-1 ring-slate-200 hover:ring-slate-400"
            >
              {g} <span className="text-slate-400">({PRODUCTS.filter((p) => p.category === g).length})</span>
            </a>
          ))}
        </nav>
        {PRODUCT_GROUPS.map((g) => (
          <div key={g} id={groupId(g)} className="mt-10 scroll-mt-24">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{g}</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.filter((p) => p.category === g).map((p) => (
                <article key={p.slug} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
                  <Link href={`/urunler/${p.slug}`} className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-slate-50 p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.images[0].src}
                      alt={p.images[0].alt}
                      width={p.images[0].w}
                      height={p.images[0].h}
                      className="max-h-full max-w-full rounded-2xl object-contain transition duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold tracking-wide text-brand-700 uppercase">
                      {p.category}
                    </p>
                    <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink-900">
                      <Link href={`/urunler/${p.slug}`} className="hover:underline">
                        {p.name}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 leading-relaxed text-slate-600">{p.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-medium text-ink-800">
                      {p.highlights.map((h) => (
                        <li key={h.t} className="flex items-center gap-1.5">
                          <CircleCheck className="h-4 w-4 text-brand-600" aria-hidden /> {h.t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                      <Link
                        href={`/urunler/${p.slug}#teklif-al`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-5 py-3 font-extrabold text-ink-950 hover:bg-brand-400"
                      >
                        Teklif al <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                      <Link
                        href={`/urunler/${p.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-950 px-5 py-3 font-bold text-white hover:bg-ink-800"
                      >
                        İncele
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
        <p className="mt-8 flex items-start gap-2 text-sm text-slate-500">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {site.name} bu ürünlerin satıcısı değildir. Talebinizi satıcı firmaya iletir; fiyat teklifi, satış, kargo, iade ve fatura
          satıcıya aittir.
        </p>
      </section>
    </PublicShell>
  );
}

export function ProductView({ p }: { p: Product }) {
  return (
    <PublicShell lang="tr" alternates={ALTS(`/urunler/${p.slug}`)}>
      <nav aria-label="Konum" className="mx-auto max-w-6xl px-4 pt-4 text-sm text-slate-500 sm:pt-6">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:text-ink-900">
              Ana sayfa
            </Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <li>
            <Link href="/urunler" className="hover:text-ink-900">
              Ürünler
            </Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <li className="font-semibold text-ink-900" aria-current="page">
            {p.name}
          </li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-5 sm:py-8 lg:grid-cols-2 lg:gap-10">
        <ProductGallery images={p.images} name={p.name} />
        <div>
          <p className="text-sm font-bold tracking-wide text-brand-700 uppercase">
            {p.category}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{p.name}</h1>
          <p className="mt-3 text-lg font-semibold text-ink-800 sm:text-xl">{p.tagline}</p>
          <p className="mt-4 leading-relaxed text-slate-600">{p.summary}</p>

          <a
            href="#teklif-al"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-[17px] font-extrabold text-ink-950 shadow-lg shadow-brand-500/25 hover:bg-brand-400 sm:w-auto"
          >
            Ücretsiz teklif al <ArrowDown className="h-5 w-5" aria-hidden />
          </a>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
            <li className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-brand-600" aria-hidden /> 24 saat içinde satıcıya iletilir
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-600" aria-hidden /> Ücretsiz, bağlayıcı değil
            </li>
          </ul>

          <ul className="mt-7 space-y-3">
            {p.highlights.map((h) => (
              <li key={h.t} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <BadgeCheck className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-bold text-ink-900">{h.t}</span>
                  <span className="block text-sm text-slate-600">{h.d}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <SellerNote p={p} />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            {p.sections.map((s) => (
              <div key={s.h}>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{s.h}</h2>
                <p className="mt-3 text-[17px] leading-relaxed text-slate-700">{s.p}</p>
              </div>
            ))}
            {p.steps && (
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Nasıl kullanılır?</h2>
                <ol className="mt-5 grid gap-4 sm:grid-cols-3">
                  {p.steps.map((s, n) => (
                    <li key={s.t} className="rounded-2xl border border-slate-200 p-5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-brand-300">{n + 1}</span>
                      <p className="mt-3 font-bold text-ink-900">{s.t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.d}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {p.useCases && (
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Nerelerde kullanılır?</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {p.useCases.map((u) => (
                    <div key={u.t} className="rounded-2xl bg-slate-50 p-5">
                      <p className="font-bold text-ink-900">{u.t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{u.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-200 p-5">
              <h2 className="font-bold text-ink-900">Ürün bilgileri</h2>
              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                {p.specs.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-right font-semibold text-ink-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl bg-brand-50 p-5 ring-1 ring-brand-200">
              <h2 className="font-bold text-ink-900">{p.wholesale.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{p.wholesale.text}</p>
              <a href="#teklif-al" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-ink-900 underline">
                Teklif formuna git <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="teklif-al" className="scroll-mt-20 bg-slate-50">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900">{p.name} için ücretsiz teklif alın</h2>
          <p className="mt-2 text-slate-600">
            Ürünü ve adedi seçin, iletişim bilgilerinizi bırakın. Talebiniz en geç 24 saat içinde satıcıya iletilir; satıcı sizi arayıp
            fiyat teklifi verir.
          </p>
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ProductForm defaultProduct={p.slug} />
          </div>
        </div>
      </section>

      {p.faq && (
        <section className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Sık sorulan sorular</h2>
          <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {p.faq.map((f) => (
              <details key={f.q} className="p-5">
                <summary className="cursor-pointer list-none font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <Link href="/urunler" className="inline-flex items-center gap-1 text-sm font-semibold text-ink-900 underline">
          Tüm ürünler
        </Link>
      </section>
    </PublicShell>
  );
}
