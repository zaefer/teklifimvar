import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, ChevronRight, CircleCheck, Info, Mail, MessageCircle, Phone, Store } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ProductGallery } from "@/components/product-gallery";
import { site } from "@/config/site";
import { PRODUCTS, type Product } from "@/lib/products";

/** Ürünler yalnızca Türkçe sayfalardır; dil seçicide İngilizce ana sayfaya gider. */
const ALTS = (path: string) => ({ tr: path, en: "/en" });

function wholesaleHref(p: Product): string {
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(p.wholesale.message)}`
    : `mailto:${site.email}?subject=${encodeURIComponent(`${p.name} toplu sipariş`)}`;
}

/** Satıcı bilgisi ve yönlendirme açıklaması (müşteri kiminle alışveriş yaptığını bilsin). */
function SellerNote({ p }: { p: Product }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
      <p className="flex items-center gap-2 font-semibold text-ink-900">
        <Store className="h-4 w-4 text-slate-500" aria-hidden /> Satıcı: {p.seller.name}
        <span className="font-normal text-slate-500">· {p.seller.about}</span>
      </p>
      <p className="mt-2 leading-relaxed">
        Satış, ödeme, kargo, iade ve fatura satıcının {p.buy.platform} mağazası üzerinden yapılır. {site.name} satış yapmaz; sizi
        satıcının mağazasına yönlendirir. Güncel fiyat ve stok bilgisi satıcının mağazasındadır.
      </p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <a href={p.seller.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 underline hover:text-ink-900">
          {p.seller.url.replace(/^https?:\/\//, "")}
        </a>
        <a href={`tel:${p.seller.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1 hover:text-ink-900">
          <Phone className="h-3 w-3" aria-hidden /> {p.seller.phone}
        </a>
        <a href={`mailto:${p.seller.email}`} className="inline-flex items-center gap-1 hover:text-ink-900">
          <Mail className="h-3 w-3" aria-hidden /> {p.seller.email}
        </a>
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
            Beğendiğiniz ürünü satıcının kendi mağazasından satın alabilirsiniz. İşletmeniz için toplu sipariş vermek isterseniz bize
            yazın, toptan fiyatı satıcıdan alıp size iletelim.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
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
                  {p.brand} · {p.category}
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
                    href={`/urunler/${p.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ink-950 px-5 py-3 font-bold text-white hover:bg-ink-800"
                  >
                    İncele <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <a
                    href={p.buy.url}
                    target="_blank"
                    rel="sponsored noopener"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-5 py-3 font-extrabold text-ink-950 hover:bg-brand-400"
                  >
                    {p.buy.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 flex items-start gap-2 text-sm text-slate-500">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {site.name} bu ürünlerin satıcısı değildir. Satış, ödeme, kargo, iade ve fatura satıcının mağazası üzerinden yapılır.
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
            {p.brand} · {p.category}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{p.name}</h1>
          <p className="mt-3 text-lg font-semibold text-ink-800 sm:text-xl">{p.tagline}</p>
          <p className="mt-4 leading-relaxed text-slate-600">{p.summary}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={p.buy.url}
              target="_blank"
              rel="sponsored noopener"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-[17px] font-extrabold text-ink-950 shadow-lg shadow-brand-500/25 hover:bg-brand-400"
            >
              {p.buy.label} <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={wholesaleHref(p)}
              target="_blank"
              rel="noopener"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink-950 px-6 py-4 font-bold text-white hover:bg-ink-800"
            >
              <MessageCircle className="h-5 w-5" aria-hidden /> Toplu sipariş için yazın
            </a>
          </div>
          <p className="mt-2 text-xs text-slate-500">&quot;{p.buy.label}&quot; sizi satıcının {p.buy.platform} mağazasına götürür.</p>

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
              <a
                href={wholesaleHref(p)}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp&apos;tan yazın
              </a>
            </div>
          </aside>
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
