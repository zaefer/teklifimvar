import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageTitle } from "@/components/admin/ui";
import { ManualLeadForm } from "@/components/admin/manual-lead-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Elle talep ekle" };

export default async function NewLeadPage() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin/talepler" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Talepler
      </Link>
      <PageTitle sub="Telefon, WhatsApp, tanıdık veya fuardan gelen talepleri buradan kaydedin.">Elle talep ekle</PageTitle>
      <div className="max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <ManualLeadForm />
      </div>
    </>
  );
}
