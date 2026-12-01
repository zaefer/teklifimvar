import { BadgeCheck, CircleCheck, ClipboardList, FileText, MapPin, MessageCircle, Phone, ShieldCheck, Target, Wallet } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";
import { pricing } from "@/config/pricing";
import { displayPhoneHref, formatMoney } from "@/lib/format";

/**
 * Firmalara gönderilen sunum sayfası (/firma-sunumu). Menüde ve site haritasında yoktur,
 * arama motorlarına kapalıdır; bağlantıyla açılır. Fiyatlar src/config/pricing.ts'ten gelir.
 */

const REASONS = [
  { icon: Wallet, t: "Sadece gerçek talebe ödersiniz", d: `Reklamda talep gelse de gelmese de tıklama başına ödersiniz. Bizde yalnızca iletilen talep için ödersiniz; sahte veya ulaşılamayan talep ${pricing.disputeDays} iş günü içinde bildirildiğinde ücretsizdir.` },
  { icon: Target, t: "Reklamınıza tıklamayacak müşteriler", d: "\"Palet rafı fiyatları\", \"raf firmaları\" diye arayan alıcı karşılaştırma yapmak ister, tek bir firmaya numarasını bırakmaktan çekinir. Biz bu kişiyi yakalarız; talepler mevcut işinizin üstüne gelir." },
  { icon: ClipboardList, t: "Talep hazır gelir", d: "Raf tipi, palet sayısı, depo ölçüleri, fotoğraf veya malzeme listesi, şehir ve zamanlama. Satış ekibiniz aramadan önce ne istendiğini bilir." },
  { icon: ShieldCheck, t: "Önceden kontrol edilir", d: "Her talep yapay zekâ ve kural tabanlı kontrollerden geçer; deneme, şaka ve kapsam dışı talepler size gelmez." },
  { icon: BadgeCheck, t: "Sınırlı rekabet", d: `Bir talep en fazla ${site.maxSuppliersPerLead} firmaya gider; fiyat savaşına boğulmazsınız.` },
  { icon: MapPin, t: "Yeni bölgeler", d: "Kendinizin reklam vermeyeceği illerden de talep alırsınız. Hizmet verdiğiniz bölgeleri siz belirlersiniz." },
];

const STEPS = [
  { t: "Anlaşırız", d: "Kategorilerinizi, bölgenizi ve paketinizi belirleriz; iki sayfalık bir anlaşma imzalarız." },
  { t: "Talep gelir", d: "Size uygun talep e-posta veya WhatsApp ile, müşterinin iletişim bilgileri ve ekleriyle gelir." },
  { t: `${pricing.callWithinHours} saat içinde ararsınız`, d: `Müşteriyi arar, "${site.name} aracılığıyla ulaşıyorum" dersiniz. Müşteri de sizi beklemektedir; firma adınızı e-postayla öğrenmiştir.` },
  { t: "Ay sonunda tek fatura", d: "İletilen talepleri ve müşteri geri bildirimlerini gösteren ekstre ve tek fatura. Geçersiz bildirilen talepler düşülür." },
];

const FAQ = [
  { q: "Kendi Google reklamımı versem olmaz mı?", a: "Verebilirsiniz; biz reklamınızın yerine değil, yanına talep getiririz. Reklamda bütçe, kelime seçimi, sahte tıklama ve ölçüm riski sizdedir; bizde yalnızca gerçek talebe ödersiniz. Ayrıca karşılaştırma yapmak isteyen alıcılar tek bir firmanın reklamına genellikle tıklamaz." },
  { q: "Talep sayısı garanti mi?", a: "Hayır, talep sayısı garantisi vermiyoruz; talep geldikçe ödersiniz. Üyelikli pakette, size talep iletilmeyen ay üyelik ücreti alınmaz." },
  { q: "Sahte veya ulaşılamayan talep gelirse?", a: `İletimden itibaren ${pricing.disputeDays} iş günü içinde e-posta veya WhatsApp ile bildirin; kontrol sonrası ücretlendirilmez.` },
  { q: "Bir talep kaç firmaya gidiyor?", a: `En fazla ${site.maxSuppliersPerLead}. Müşteriye de en fazla ${site.maxSuppliersPerLead} firmadan teklif alacağı söylenir.` },
  { q: "Müşteri bilgileri nasıl korunuyor?", a: "Müşteri, bilgilerinin en fazla 3 firmayla paylaşılmasına KVKK kapsamında açık rıza verir. Siz de bilgileri yalnızca ilgili talebe teklif vermek için kullanırsınız." },
  { q: "İstediğim zaman bırakabilir miyim?", a: `Evet. ${pricing.noticeDays} gün önceden yazılı bildirimle anlaşmayı sonlandırabilirsiniz.` },
];

export function PitchView() {
  const c = pricing.categories;
  const wa = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Merhaba, firma sunumunu inceledim. Anlaşmalı firma olmak için görüşmek istiyorum.")}`
    : null;
  const rows = [
    { l: "Depo rafı · normal talep", a: c.raf.standard, b: c.raf.member },
    { l: "Depo rafı · büyük proje", a: c.raf.big, b: c.raf.memberBig },
    { l: "Otomasyon & elektrik · normal talep", a: c.otomasyon.standard, b: c.otomasyon.member },
    { l: "Otomasyon & elektrik · büyük proje", a: c.otomasyon.big, b: c.otomasyon.memberBig },
  ];

  const Cta = ({ light = false }: { light?: boolean }) => (
    <div className="flex flex-col gap-3 sm:flex-row">
      {wa && (
        <a href={wa} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-bold text-white hover:brightness-95">
          <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp&apos;tan görüşelim
        </a>
      )}
      {site.phone && (
        <a
          href={displayPhoneHref(site.phone)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-bold ${light ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15" : "bg-ink-950 text-white hover:bg-ink-800"}`}
        >
          <Phone className="h-5 w-5" aria-hidden /> {site.phone}
        </a>
      )}
    </div>
  );

  return (
    <PublicShell lang="tr">
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:py-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-200 ring-1 ring-white/15">
            Depo rafı ve otomasyon firmaları için
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
            Bölgenizdeki gerçek talepler size gelsin,{" "}
            <span className="bg-linear-to-r from-brand-300 via-brand-400 to-brand-500 bg-clip-text text-transparent">yalnızca gerçek talebe ödeyin.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-200">
            {site.name}, depo rafı ve endüstriyel otomasyon ihtiyacı olan işletmelerin teklif taleplerini toplar ve en fazla{" "}
            {site.maxSuppliersPerLead} anlaşmalı firmaya iletir. Reklam riskini biz üstleniriz; siz müşteriyi arar, teklifinizi verirsiniz.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-200">
            {[`İlk ${pricing.freeTrialLeads} talep ücretsiz`, "Geçersiz talep ücretsiz", "Taahhüt yok"].map((x) => (
              <li key={x} className="flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-brand-400" aria-hidden /> {x}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Cta light />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">Neden bizden talep almalısınız?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r) => (
            <div key={r.t} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <r.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-3 font-bold text-ink-900">{r.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{r.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Nasıl çalışır?</h2>
            <ol className="mt-5 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-brand-300">{i + 1}</span>
                  <div>
                    <p className="font-bold text-ink-900">{s.t}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <FileText className="h-4 w-4" aria-hidden /> Size gelen talep böyle görünür (örnek)
            </p>
            <pre className="mt-2 overflow-x-auto rounded-2xl bg-ink-950 p-5 text-[13px] leading-relaxed whitespace-pre-wrap text-ink-100">
              {[
                `${site.name} · Depo Rafı talebi (TV-00042)`,
                "Konum: Kocaeli / Gebze OSB",
                "Zaman: Hemen (1 ay içinde)",
                "Raf tipi: Palet rafı",
                "Depo: 20 × 40 m, tavan 9 m",
                "Hedef palet sayısı: 600",
                "Montaj: Montaj dahil",
                "Ekler: 2 fotoğraf",
                "",
                "Firma: (müşterinin firması)",
                "Yetkili: (ad soyad)",
                "Telefon / E-posta: (iletişim bilgileri)",
              ].join("\n")}
            </pre>
            <p className="mt-2 text-xs text-slate-500">Örnektir; gerçek talepte müşterinin bilgileri yer alır.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">Paketler</h2>
        {pricing.showPrices ? (
          <>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3">Talep başı ücret</th>
                    <th className="px-5 py-3 text-right">Üyeliksiz</th>
                    <th className="px-5 py-3 text-right">Üyelikli ({formatMoney(pricing.membershipFee)}/ay)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r) => (
                    <tr key={r.l}>
                      <td className="px-5 py-3 font-semibold text-ink-900">{r.l}</td>
                      <td className="px-5 py-3 text-right tabular-nums">{formatMoney(r.a)}</td>
                      <td className="px-5 py-3 text-right font-bold text-brand-700 tabular-nums">{formatMoney(r.b)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-1 text-sm text-slate-600">
              <li>• Ücretlere KDV dahil değildir. İlk {pricing.freeTrialLeads} talep ücretsizdir.</li>
              <li>• Üyelikli pakette size talep iletilmeyen ay üyelik ücreti alınmaz.</li>
              <li>
                • Büyük proje: depo rafında mezanin, 1.000+ palet, 3.000 m²+ depo veya 500.000 TL+ bütçe; otomasyonda proje veya pano
                imalatı.
              </li>
              <li>• Çok talep almak isteyen firmalar için üyelikli paket daha avantajlıdır.</li>
            </ul>
          </>
        ) : (
          <p className="mt-4 text-slate-600">Paketleri ve ücretleri kısa bir görüşmede sizin bölgenize ve alanınıza göre belirliyoruz.</p>
        )}
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">Sık sorulan sorular</h2>
          <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hero text-white">
        <div className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-3xl font-extrabold tracking-tight">İlk {pricing.freeTrialLeads} talep bizden.</h2>
          <p className="mt-3 max-w-xl text-ink-200">Kısa bir görüşmeyle kategorinizi ve bölgenizi belirleyelim; uygun ilk talepler ücretsiz size gelsin.</p>
          <div className="mt-6">
            <Cta light />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
