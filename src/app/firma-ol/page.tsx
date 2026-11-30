import type { Metadata } from "next";
import { BadgeCheck, Filter, MapPin } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ApplicationForm } from "@/components/forms/application-form";

export const metadata: Metadata = {
  title: "Anlaşmalı Firma Olun · Raf ve Otomasyon Tedarikçileri",
  description: "Depo rafı veya otomasyon alanında hizmet veriyorsanız, bölgenizdeki doğrulanmış talepleri size iletelim.",
  alternates: { canonical: "/firma-ol" },
};

const points = [
  { icon: BadgeCheck, t: "Doğrulanmış talepler", d: "Her talebi size iletmeden önce müşteriyi arayıp ihtiyacı netleştiriyoruz." },
  { icon: MapPin, t: "Bölgenize uygun", d: "Yalnızca hizmet verdiğiniz bölge ve kategorideki talepler gelir." },
  { icon: Filter, t: "Sınırlı rekabet", d: "Bir talep en fazla 3 firmaya iletilir; fiyat savaşına boğulmazsınız." },
];

export default function FirmaOlPage() {
  return (
    <PublicShell>
      <section className="bg-hero text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:pt-14">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold tracking-wide text-brand-200 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> Anlaşmalı firma olun
          </p>
          <h1 className="mt-4 max-w-3xl text-[2.1rem] leading-[1.1] font-extrabold tracking-tight sm:text-5xl">
            Müşteri aramayın, <span className="text-brand-400">talep size gelsin</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">
            Depo rafı veya otomasyon alanında hizmet veriyorsanız anlaşmalı firmamız olun. Bölgenizdeki doğrulanmış talepler
            doğrudan size gelsin.
          </p>
        </div>
      </section>
      <div className="mx-auto -mt-16 grid max-w-6xl gap-8 px-4 pb-20 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-ink-900/5 sm:p-8">
          <ApplicationForm />
        </div>
        <aside className="space-y-4 lg:pt-20">
          <div className="rounded-2xl bg-ink-950 p-6 text-white">
            <h2 className="font-extrabold">Nasıl çalışıyoruz?</h2>
            <ol className="mt-4 space-y-4">
              {[
                { t: "Başvurun", d: "Sizi arayıp tanışalım; hizmet bölgenizi ve uzmanlığınızı konuşalım." },
                { t: "Anlaşalım", d: "Sabit aylık üyelik + yalnızca size iletilen talepler için talep başı ücret." },
                { t: "Talepler gelsin", d: "Ay sonunda tek fatura ve ayrıntılı ekstre; geçersiz talepler ücretsiz." },
              ].map((x, i) => (
                <li key={x.t} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-extrabold text-ink-950">{i + 1}</span>
                  <span>
                    <span className="block font-bold">{x.t}</span>
                    <span className="block text-sm text-ink-200">{x.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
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
