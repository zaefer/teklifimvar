import { CircleCheck, PhoneCall, Handshake, ClipboardList } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";

export function CategoryLanding({
  eyebrow,
  title,
  subtitle,
  bullets,
  form,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  bullets: string[];
  form: React.ReactNode;
  aside: React.ReactNode;
}) {
  return (
    <PublicShell>
      <section className="bg-blueprint text-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-24 sm:pt-14">
          <p className="text-xs font-bold tracking-wider text-amber-400 uppercase">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{subtitle}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-1.5">
                <CircleCheck className="h-4 w-4 text-amber-400" aria-hidden /> {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto -mt-16 grid max-w-6xl gap-8 px-4 pb-20 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8">{form}</div>
        <aside className="space-y-6 lg:pt-20">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-slate-900">Formu gönderdikten sonra</h2>
            <ol className="mt-4 space-y-4">
              {[
                { icon: ClipboardList, t: "Talebiniz bize ulaşır", d: "Bilgilerinizi kontrol ederiz." },
                { icon: PhoneCall, t: "Sizi ararız", d: `${site.callbackPromise[0].toUpperCase()}${site.callbackPromise.slice(1)} ihtiyacınızı netleştiririz.` },
                { icon: Handshake, t: "Teklifler gelir", d: `En fazla ${site.maxSuppliersPerLead} uygun firma size teklif sunar.` },
              ].map((s) => (
                <li key={s.t} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                    <s.icon className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">{s.t}</span>
                    <span className="block text-sm text-slate-600">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {aside}
        </aside>
      </div>
    </PublicShell>
  );
}

export function AsideList({ title, items }: { title: string; items: { t: string; d: string }[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="font-bold text-slate-900">{title}</h2>
      <dl className="mt-4 space-y-3">
        {items.map((i) => (
          <div key={i.t}>
            <dt className="text-sm font-semibold text-slate-900">{i.t}</dt>
            <dd className="text-sm text-slate-600">{i.d}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
