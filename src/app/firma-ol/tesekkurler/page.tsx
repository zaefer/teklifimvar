import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";

export const metadata: Metadata = { title: "Başvurunuz alındı", robots: { index: false } };

export default function Page() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-2xl px-4 py-16 sm:py-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-900/5 sm:p-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CircleCheck className="h-9 w-9 text-emerald-600" aria-hidden />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900">Başvurunuz alındı</h1>
          <p className="mt-3 text-slate-600">
            Firmanızı tanımak için kısa süre içinde sizi arayacağız. Görüşmede çalışma koşullarını ve talep iletim sürecini
            birlikte netleştireceğiz.
          </p>
          <Link href="/" className="mt-8 inline-flex rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">
            Ana sayfaya dön
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
