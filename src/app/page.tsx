import Link from "next/link";
import {
  ArrowRight, BadgeCheck, CircleCheck, ClipboardList, Clock, Cpu, Handshake, PhoneCall, ShieldCheck, Users, Warehouse,
} from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";

const categories = [
  {
    href: "/depo-rafi",
    icon: Warehouse,
    title: "Depo Rafı",
    text: "Palet rafı, drive-in, mezanin, hafif ve orta yük rafları. Yeni kurulum veya mevcut depoya ekleme.",
    tags: ["Palet rafı", "Mezanin", "Drive-in", "Konsol raf"],
    cta: "Raf teklifi al",
  },
  {
    href: "/otomasyon",
    icon: Cpu,
    title: "Otomasyon & Elektrik",
    text: "PLC, HMI, sürücü, şalt malzemesi tedariki; pano imalatı ve otomasyon projeleri.",
    tags: ["Malzeme listesi", "Pano imalatı", "PLC / SCADA", "Muadil ürün"],
    cta: "Otomasyon teklifi al",
  },
];

const steps = [
  {
    icon: ClipboardList,
    title: "İhtiyacınızı yazın",
    text: "2 dakikalık formu doldurun. Ölçüleri bilmiyorsanız fotoğraf ya da malzeme listesi yüklemeniz yeterli.",
  },
  {
    icon: PhoneCall,
    title: "Sizi arayıp netleştirelim",
    text: `Uzmanımız ${site.callbackPromise} sizi arar, eksik bilgileri birlikte tamamlarız.`,
  },
  {
    icon: Handshake,
    title: "Teklifleri karşılaştırın",
    text: `Talebiniz uygun en fazla ${site.maxSuppliersPerLead} firmaya iletilir. Teklifleri karşılaştırır, dilediğinizle çalışırsınız.`,
  },
];

const reasons = [
  { icon: Clock, title: "Zaman kazanın", text: "Firma firma aramak yerine ihtiyacınızı bir kez anlatın." },
  { icon: BadgeCheck, title: "Kontrol edilmiş firmalar", text: "Çalıştığımız tedarikçileri önceden görüşerek seçiyoruz." },
  { icon: Users, title: "En fazla 3 firma", text: "Bilgileriniz herkese dağıtılmaz; telefonunuz durmadan çalmaz." },
  { icon: ShieldCheck, title: "Ücretsiz, bağlayıcı değil", text: "Teklif almak ücretsizdir; kabul edip etmemek size kalmış." },
];

const faqs = [
  {
    q: "Teklif almak ücretli mi?",
    a: "Hayır. Talep oluşturmak ve teklif almak tamamen ücretsizdir. Gelen tekliflerden birini kabul etmek zorunda değilsiniz.",
  },
  {
    q: "Talebim kaç firmaya iletiliyor?",
    a: `En fazla ${site.maxSuppliersPerLead} firmaya. Talebinizi, ihtiyacınıza ve bölgenize en uygun firmalarla eşleştiriyoruz.`,
  },
  {
    q: "Depo ölçülerini bilmiyorum, yine de talep oluşturabilir miyim?",
    a: "Evet. Deponuzun fotoğrafını yükleyin veya kısaca anlatın. Uzmanımız sizi arayıp gerekli bilgileri birlikte netleştirir; gerekirse firmalar keşif için yerinde inceleme yapar.",
  },
  {
    q: "Elimde malzeme listesi var, nasıl gönderebilirim?",
    a: "Otomasyon formunda listeyi Excel veya PDF olarak yükleyebilir ya da ürün kodlarını ve adetleri doğrudan yazabilirsiniz. Muadil ürün kabul edip etmediğinizi de belirtebilirsiniz.",
  },
  {
    q: "Hangi şehirlerde hizmet veriyorsunuz?",
    a: "Türkiye'nin her yerinden talep oluşturabilirsiniz. Talebinizi bölgenize hizmet veren firmalarla eşleştiririz.",
  },
  {
    q: "Bilgilerim güvende mi?",
    a: "Bilgileriniz KVKK kapsamında korunur ve yalnızca talebinizi iletmek için seçilen firmalarla paylaşılır. Dilediğiniz zaman silinmesini isteyebilirsiniz.",
  },
];

export default function Home() {
  return (
    <PublicShell>
      {/* Giriş */}
      <section className="bg-blueprint relative overflow-hidden text-white">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300 uppercase">
              Endüstriyel tedarikte teklif toplama
            </p>
            <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              İhtiyacınızı bir kez yazın,
              <br />
              <span className="text-amber-400">firmalar &ldquo;teklifim var&rdquo;</span> desin.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Depo rafı ve endüstriyel otomasyon ihtiyaçlarınız için tek formla, kontrol edilmiş en fazla {site.maxSuppliersPerLead}{" "}
              firmadan karşılaştırmalı teklif alın.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {["Ücretsiz", "Bağlayıcı değil", "2 dakikada talep"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-amber-400" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div id="teklif-al" className="mt-12 grid scroll-mt-24 gap-4 md:grid-cols-2">
            {categories.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group relative flex flex-col rounded-2xl bg-white p-6 text-slate-900 shadow-xl ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:shadow-2xl sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                    <c.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <ArrowRight className="h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-slate-900" aria-hidden />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold tracking-tight">{c.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.text}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <li key={t} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 ring-1 ring-amber-500/60 transition group-hover:bg-amber-300">
                  {c.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nasıl çalışır */}
      <section id="nasil-calisir" className="scroll-mt-16 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-amber-600 uppercase">Nasıl çalışır?</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Üç adımda doğru teklife ulaşın</h2>
          </div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="absolute top-6 right-6 text-5xl leading-none font-black text-slate-100">{i + 1}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Neden */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="text-sm font-bold tracking-wide text-amber-600 uppercase">Neden {site.name}?</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Satın almacı için daha az telefon, daha çok seçenek
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Raf ya da otomasyon projesi için teklif toplamak çoğu zaman günler sürer: firma bulmak, tek tek aramak, aynı bilgiyi
              defalarca anlatmak. {site.name} bu işi sizin yerinize yapar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <r.icon className="h-6 w-6 text-slate-900" aria-hidden />
                <h3 className="mt-3 font-bold text-slate-900">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">Sık sorulan sorular</h2>
          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-slate-900">
                  {f.q}
                  <span className="text-xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Firmalar için */}
      <section className="px-4 pb-16 sm:pb-24">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl bg-amber-400 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">Tedarikçi misiniz? &ldquo;Teklifim var&rdquo; diyenlerden olun.</h2>
            <p className="mt-2 max-w-2xl text-slate-800">
              Raf veya otomasyon alanında hizmet veriyorsanız, bölgenizdeki doğrulanmış talepleri size iletelim.
            </p>
          </div>
          <Link href="/firma-ol" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-bold text-white hover:bg-slate-800">
            Firma başvurusu <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
