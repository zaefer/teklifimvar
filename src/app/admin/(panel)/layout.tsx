import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { LogoMark } from "@/components/site-chrome";
import { AdminNav } from "@/components/admin/nav";
import { requireAdmin } from "@/lib/auth";
import { countLeadsByStatus } from "@/lib/leads";
import { logout } from "@/app/admin/actions";

export const metadata: Metadata = { title: { default: "Yönetim", template: "%s · Yönetim" }, robots: { index: false } };

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const counts = await countLeadsByStatus();
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-30 bg-[#0b1220] text-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <LogoMark className="h-7 w-7" />
            <span className="hidden font-extrabold tracking-tight sm:inline">
              Teklifim<span className="text-amber-400">Var</span> <span className="font-medium text-slate-400">· Yönetim</span>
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
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}
