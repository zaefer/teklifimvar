import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck, MessageCircle, PhoneCall } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { ConversionPing } from "@/components/conversion-ping";
import { CATEGORIES, isCategory } from "@/lib/catalog";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Talebiniz alındı",
  robots: { index: false },
};

export default async function TesekkurlerPage({ searchParams }: PageProps<"/tesekkurler">) {
  const sp = await searchParams;
  const k = typeof sp.k === "string" && isCategory(sp.k) ? sp.k : null;
  const no = typeof sp.no === "string" && /^TV-\d{1,10}$/.test(sp.no) ? sp.no : "";
  const other = k === "raf" ? CATEGORIES.otomasyon : CATEGORIES.raf;

  return (
    <PublicShell>
      {no && k && <ConversionPing leadNo={no} category={k} />}
      <section className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-900/5 sm:p-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CircleCheck className="h-9 w-9 text-emerald-600" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">Talebiniz alındı, teşekkürler!</h1>
          {no && (
            <p className="mt-3 text-slate-600">
              Talep numaranız: <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono font-bold text-slate-900">{no}</span>
            </p>
          )}
          <div className="mt-8 rounded-2xl bg-amber-50 p-5 text-left ring-1 ring-amber-200">
            <p className="flex items-start gap-3 text-[15px] text-slate-800">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden />
              <span>
                Uzmanımız <strong>{site.callbackPromise}</strong> sizi arayacak. Telefonunuzun açık olduğundan emin olun; bilinmeyen
                numaradan gelen aramayı kaçırmayın.
              </span>
            </p>
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {site.whatsapp && (
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Merhaba, ${no} numaralı talebim hakkında yazıyorum.`)}`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-white hover:brightness-95"
              >
                <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp ile ekleme yap
              </a>
            )}
            <Link href={other.path} className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">
              {other.label} için de teklif al
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
