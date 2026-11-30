import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Building2, CircleCheck, CircleX, ClipboardList, Clock, Cpu, Factory, Handshake, PackageSearch,
  PhoneCall, ShieldCheck, Truck, Users, Warehouse,
} from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";
import { JsonLd, faqLd } from "@/components/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const promises = [
  { icon: ShieldCheck, t: "Ücretsiz, bağlayıcı değil", d: "Teklif almak için hiçbir ücret ödemezsiniz." },
  { icon: Users, t: `En fazla ${site.maxSuppliersPerLead} firma`, d: "Bilgileriniz herkese dağıtılmaz." },
  { icon: Clock, t: "1 iş günü içinde dönüş", d: "Uzmanımız sizi arayıp ihtiyacı netleştirir." },
  { icon: BadgeCheck, t: "Anlaşmalı firmalar", d: "Tanıdığımız ve anlaştığımız firmalarla çalışırız." },
];

const steps = [
  { icon: ClipboardList, t: "İhtiyacınızı yazın", d: "2 dakikalık formu doldurun. Ölçüleri bilmiyorsanız fotoğraf ya da malzeme listesi yüklemeniz yeterli." },
  { icon: PhoneCall, t: "Sizi arayıp netleştirelim", d: `Uzmanımız ${site.callbackPromise} arar; eksik bilgileri birlikte tamamlarız, siz tekrar tekrar anlatmazsınız.` },
  { icon: Handshake, t: "Teklifleri karşılaştırın", d: `Talebiniz uygun en fazla ${site.maxSuppliersPerLead} firmaya iletilir. Teklifleri karşılaştırır, dilediğinizle çalışırsınız.` },
];

const alone = [
  "Firma firma aramak, internette saatler geçirmek",
  "Aynı ölçüleri ve ihtiyacı her firmaya yeniden anlatmak",
  "Kıyaslaması zor, farklı biçimlerde teklifler",
  "Bir kez numaranızı verince durmayan telefonlar",
];
const withUs = [
  "Tek form, 2 dakika; gerisini biz takip ederiz",
  "İhtiyacınızı uzmanımız netleştirir, firmalara eksiksiz iletir",
  "Aynı bilgiyle hazırlanmış, karşılaştırılabilir teklifler",
  `Bilgileriniz yalnızca en fazla ${site.maxSuppliersPerLead} seçili firmayla paylaşılır`,
];

const categories = [
  {
    href: "/depo-rafi",
    icon: Warehouse,
    title: "Depo Rafı",
    text: "Yeni depo kurulumu veya mevcut depoya ekleme. Montajlı ya da sadece malzeme.",
    items: ["Palet rafı (selektif)", "Drive-in raf", "Mezanin / asma kat", "Hafif ve orta yük rafı", "Konsol (cantilever) raf"],
    cta: "Depo rafı teklifi al",
  },
  {
    href: "/otomasyon",
    icon: Cpu,
    title: "Otomasyon & Elektrik",
    text: "Malzeme listenizi yükleyin; marka veya muadil seçenekleriyle teklif alın.",
    items: ["PLC, HMI ve sürücüler", "Kontaktör ve şalt malzemeleri", "Elektrik panosu imalatı", "Otomasyon projeleri (PLC/SCADA)", "Schneider, Siemens, ABB ve muadilleri"],
    cta: "Otomasyon teklifi al",
  },
];

const audiences = [
  { icon: Truck, t: "Lojistik ve depolama firmaları" },
  { icon: Factory, t: "Üretim tesisleri ve fabrikalar" },
  { icon: PackageSearch, t: "E-ticaret ve dağıtım depoları" },
  { icon: Building2, t: "Pano üreticileri ve elektrik taahhüt firmaları" },
];

const faqs = [
  { q: "Teklif almak ücretli mi?", a: "Hayır. Talep oluşturmak ve teklif almak tamamen ücretsizdir. Gelen tekliflerden birini kabul etmek zorunda değilsiniz." },
  {
    q: "Ücretsizse siz nasıl kazanıyorsunuz?",
    a: "Hizmetimizi anlaşmalı tedarikçi firmalar finanse eder: talebinizi ilettiğimiz firmalar bize hizmet bedeli öder. Sizden hiçbir ücret alınmaz.",
  },
  { q: "Talebim kaç firmaya iletiliyor?", a: `En fazla ${site.maxSuppliersPerLead} firmaya. Talebinizi ihtiyacınıza ve bölgenize en uygun firmalarla eşleştiririz.` },
  {
    q: "Depo ölçülerini bilmiyorum, yine de talep oluşturabilir miyim?",
    a: "Evet. Deponuzun fotoğrafını yükleyin veya kısaca anlatın. Uzmanımız sizi arayıp gerekli bilgileri birlikte netleştirir; gerekirse firmalar yerinde keşif yapar.",
  },
  {
    q: "Elimde malzeme listesi var, nasıl gönderebilirim?",
    a: "Otomasyon formunda listeyi Excel veya PDF olarak yükleyebilir ya da ürün kodlarını ve adetleri yazabilirsiniz. Muadil ürün kabul edip etmediğinizi de belirtebilirsiniz.",
  },
  { q: "Hangi şehirlerde hizmet veriyorsunuz?", a: "Türkiye'nin her yerinden talep oluşturabilirsiniz. Talebinizi bölgenize hizmet veren firmalarla eşleştiririz." },
  {
    q: "Bilgilerim güvende mi?",
    a: "Bilgileriniz KVKK kapsamında korunur ve yalnızca talebinizi iletmek için seçilen firmalarla paylaşılır. Dilediğiniz zaman silinmesini isteyebilirsiniz.",
  },
];

export default function Home() {
  return (
    <PublicShell stickyCta>
      <JsonLd data={faqLd(faqs)} />
      {/* Giriş */}
      <section className="bg-hero relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-200 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> Depo rafı · Otomasyon · Elektrik
            </p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
              Bir kez anlatın,
              <br />
              <span className="bg-linear-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">en uygun teklifler</span>
              <br />
              size gelsin.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200">
              Firma firma aramayın. İhtiyacınızı 2 dakikada yazın; anlaşmalı en fazla {site.maxSuppliersPerLead} firmadan
              karşılaştırmalı teklif alın.
            </p>
            <div id="teklif-al" className="mt-8 flex scroll-mt-24 flex-col gap-3 sm:flex-row">
              <Link
                href="/depo-rafi"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-[17px] font-extrabold text-ink-950 shadow-lg shadow-brand-500/25 transition hover:bg-brand-400"
              >
                <Warehouse className="h-5 w-5" aria-hidden /> Depo rafı teklifi al
              </Link>
              <Link
                href="/otomasyon"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-4 text-[17px] font-bold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                <Cpu className="h-5 w-5" aria-hidden /> Otomasyon teklifi al
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-200">
              {["Ücretsiz", "Bağlayıcı değil", "2 dakikada talep"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-brand-400" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Örnek görünüm: talep nasıl teklife dönüşür */}
          <div className="relative mx-auto w-full max-w-md" aria-hidden>
            <div className="absolute -inset-6 rounded-[2rem] bg-brand-500/10 blur-2xl" />
            <div className="relative rounded-3xl bg-white p-5 text-ink-950 shadow-2xl ring-1 ring-white/10">
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-ink-50 px-2 py-1 text-[11px] font-bold tracking-wide text-ink-500 uppercase">Örnek talep</span>
                <span className="text-xs font-semibold text-emerald-700">● Doğrulandı</span>
              </div>
              <p className="mt-3 text-lg font-extrabold">Palet rafı · 800 palet</p>
              <p className="text-sm text-slate-500">Kocaeli / Gebze OSB · Montaj dahil · 1 ay içinde</p>
              <div className="mt-4 space-y-2.5">
                {[
                  { n: "A", t: "Raf firması A", s: "Teklifim var!", c: "bg-brand-500 text-ink-950" },
                  { n: "B", t: "Raf firması B", s: "Keşif için arıyor", c: "bg-ink-900 text-white" },
                  { n: "C", t: "Raf firması C", s: "Teklif hazırlanıyor", c: "bg-sky-500 text-white" },
                ].map((o) => (
                  <div key={o.n} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${o.c}`}>{o.n}</span>
                    <span className="flex-1 text-sm font-bold">{o.t}</span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-ink-700 ring-1 ring-slate-200">{o.s}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center text-xs text-slate-500">Teklifleri yan yana karşılaştırın, karar sizin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Güvenceler */}
      <section className="relative z-10 -mt-10 px-4">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-2xl bg-slate-200 shadow-xl shadow-ink-900/5 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <div key={p.t} className="flex gap-3 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <p.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-bold text-ink-950">{p.t}</p>
                <p className="mt-0.5 text-sm text-slate-500">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Karşılaştırma */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-extrabold tracking-wide text-brand-600 uppercase">Neden {site.name}?</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">Teklif toplamak günler sürmesin</h2>
            <p className="mt-4 text-lg text-slate-600">Satın alma işinin en yorucu kısmını biz üstleniyoruz. Siz sadece karar verin.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-7">
              <p className="text-sm font-extrabold tracking-wide text-slate-500 uppercase">Kendi başınıza</p>
              <ul className="mt-5 space-y-4">
                {alone.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] text-slate-600">
                    <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-ink-950 p-7 text-white ring-1 ring-ink-800">
              <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl" />
              <p className="relative text-sm font-extrabold tracking-wide text-brand-300 uppercase">{site.name} ile</p>
              <ul className="relative mt-5 space-y-4">
                {withUs.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] font-medium text-ink-100">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <Link href="#teklif-al" className="relative mt-7 inline-flex items-center gap-2 font-bold text-brand-300 hover:text-brand-200">
                Hemen ücretsiz teklif al <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Nasıl çalışır */}
      <section id="nasil-calisir" className="scroll-mt-16 border-y border-slate-200 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold tracking-wide text-brand-600 uppercase">Nasıl çalışır?</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">Üç adımda doğru teklife ulaşın</h2>
          </div>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-linear-to-r from-brand-200 via-brand-400 to-brand-200 md:block" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.t} className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-950 text-brand-400 shadow-lg ring-4 ring-white">
                  <s.icon className="h-6 w-6" aria-hidden />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs font-extrabold text-ink-950">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-ink-950">{s.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Kategoriler */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold tracking-wide text-brand-600 uppercase">Neler için teklif alabilirsiniz?</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">Deponuzdan panonuza kadar</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {categories.map((c) => (
              <div key={c.href} className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-xl hover:shadow-ink-900/5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                  <c.icon className="h-7 w-7" aria-hidden />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink-950">{c.title}</h3>
                <p className="mt-2 text-[15px] text-slate-600">{c.text}</p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {c.items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm font-medium text-ink-800">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden /> {i}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.href}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3.5 font-extrabold text-ink-950 transition hover:bg-brand-400"
                >
                  {c.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div key={a.t} className="flex items-center gap-3 rounded-2xl bg-ink-50 px-4 py-3.5">
                <a.icon className="h-5 w-5 shrink-0 text-ink-500" aria-hidden />
                <span className="text-sm font-semibold text-ink-800">{a.t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="border-t border-slate-200 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="text-sm font-extrabold tracking-wide text-brand-600 uppercase">Sık sorulan sorular</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">Aklınıza takılanlar</h2>
            <p className="mt-4 text-slate-600">
              Başka bir sorunuz mu var? <a href={`mailto:${site.email}`} className="font-bold text-brand-700 underline">{site.email}</a> adresine yazın
              {site.whatsapp ? " veya WhatsApp'tan ulaşın" : ""}.
            </p>
          </div>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-[17px] font-bold text-ink-950">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg leading-none text-slate-500 transition group-open:rotate-45 group-open:bg-brand-100 group-open:text-brand-700">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Son çağrı */}
      <section className="bg-hero px-4 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Teklif almak <span className="text-brand-400">2 dakika</span> sürer.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-200">Ücretsiz ve bağlayıcı değil. Bugün yazın, uzmanımız sizi arasın.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/depo-rafi" className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-7 py-4 text-[17px] font-extrabold text-ink-950 hover:bg-brand-400">
              Depo rafı teklifi al <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/otomasyon" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-7 py-4 text-[17px] font-bold ring-1 ring-white/20 hover:bg-white/15">
              Otomasyon teklifi al
            </Link>
          </div>
        </div>
      </section>

      {/* Firmalar için */}
      <section className="px-4 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl border border-brand-200 bg-brand-50 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-950">Tedarikçi misiniz? Anlaşmalı firmamız olun.</h2>
            <p className="mt-2 max-w-2xl text-slate-700">
              Raf veya otomasyon alanında hizmet veriyorsanız, bölgenizdeki doğrulanmış talepler doğrudan size gelsin. Uygun aylık
              üyelik, yalnızca iletilen talep kadar ödeme.
            </p>
          </div>
          <Link href="/firma-ol" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-ink-950 px-6 py-3.5 font-bold text-white hover:bg-ink-800">
            Anlaşmalı firma olun <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
