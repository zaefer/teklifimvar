import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut, TriangleAlert } from "lucide-react";
import { LogoMark, Wordmark } from "@/components/site-chrome";
import { AdminNav } from "@/components/admin/nav";
import { requireAdmin } from "@/lib/auth";
import { countLeadsByStatus } from "@/lib/leads";
import { logout } from "@/actions/admin";
import { dataDirProblem, suggestedDataDir } from "@/lib/db";
import { CopyButton } from "@/components/admin/client-bits";

export const metadata: Metadata = { title: { default: "Yönetim", template: "%s · Yönetim" }, robots: { index: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const counts = await countLeadsByStatus();
  const dataProblem = dataDirProblem();
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-30 bg-ink-950 text-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <LogoMark className="h-7 w-7" />
            <span className="hidden font-extrabold tracking-tight sm:inline">
              <Wordmark accent="text-brand-400" /> <span className="font-medium text-slate-400">· Yönetim</span>
            </span>
          </Link>
          <AdminNav newCount={counts.yeni ?? 0} />
          <div className="ml-auto flex items-center gap-1">
            <Link href="/" target="_blank" className="hidden items-center gap-1 rounded-md px-2 py-1.5 text-sm text-slate-300 hover:text-white sm:flex">
              <ExternalLink className="h-4 w-4" aria-hidden /> Site
            </Link>
            <form action={logout}>
              <button className="flex items-center gap-1 rounded-md px-2 py-1.5 text-sm text-slate-300 hover:text-white" title="Çıkış">
                <LogOut className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Çıkış</span>
              </button>
            </form>
          </div>
        </div>
      </header>
      {dataProblem && (
        <div role="alert" className="bg-rose-600 text-white">
          <div className="mx-auto flex max-w-6xl items-start gap-2 px-4 py-3 text-sm">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <div className="space-y-2">
              <p>
                <strong>{dataProblem}.</strong> Talepler ve dosyalar bir sonraki güncellemede silinebilir. Hostinger&apos;da{" "}
                <code>DATA_DIR</code> ortam değişkenine aşağıdaki yolu yazın ve yeniden deploy edin; klasör kendiliğinden oluşturulur.
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <code className="rounded bg-white/15 px-2 py-1 font-mono text-[13px] font-semibold">{suggestedDataDir()}</code>
                <span className="rounded-md bg-white text-ink-900">
                  <CopyButton text={suggestedDataDir()} label="Kopyala" />
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}
