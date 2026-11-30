import type { Metadata } from "next";
import { BadgeCheck, Filter, MapPin, ReceiptText } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ApplicationForm } from "@/components/forms/application-form";

export const metadata: Metadata = {
  title: "Tedarikçi başvurusu",
  description: "Depo rafı veya otomasyon alanında hizmet veriyorsanız, bölgenizdeki doğrulanmış talepleri size iletelim.",
  alternates: { canonical: "/firma-ol" },
};

const points = [
  { icon: BadgeCheck, t: "Doğrulanmış talepler", d: "Her talebi size iletmeden önce müşteriyi arayıp ihtiyacı netleştiriyoruz." },
  { icon: MapPin, t: "Bölgenize uygun", d: "Yalnızca hizmet verdiğiniz bölge ve kategorideki talepler gelir." },
  { icon: Filter, t: "Sınırlı rekabet", d: "Bir talep en fazla 3 firmaya iletilir; fiyat savaşına boğulmazsınız." },
  { icon: ReceiptText, t: "Şeffaf faturalama", d: "Yalnızca ilettiğimiz talepler için ay sonunda tek fatura; geçersiz talepler ücretsiz." },
];

export default function FirmaOlPage() {
  return (
    <PublicShell>
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:pt-14">
          <p className="text-xs font-bold tracking-wider text-brand-400 uppercase">Firmalar için</p>
          <h1 className="mt-3 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Müşteri aramayın, <span className="text-brand-400">talep size gelsin</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Depo rafı veya otomasyon alanında hizmet veriyorsanız başvurun; sizi arayıp çalışma koşullarını birlikte belirleyelim.
          </p>
        </div>
      </section>
      <div className="mx-auto -mt-16 grid max-w-6xl gap-8 px-4 pb-20 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-ink-900/5 sm:p-8">
          <ApplicationForm />
        </div>
        <aside className="space-y-4 lg:pt-20">
          {points.map((p) => (
            <div key={p.t} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5">
              <p.icon className="h-6 w-6 shrink-0 text-brand-600" aria-hidden />
              <div>
                <h2 className="font-bold text-ink-900">{p.t}</h2>
                <p className="mt-1 text-sm text-slate-600">{p.d}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </PublicShell>
  );
}
