import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LogoMark } from "@/components/site-chrome";
import { LoginForm } from "@/components/admin/login-form";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Yönetici girişi", robots: { index: false } };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="bg-blueprint flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Teklifim<span className="text-amber-500">Var</span>
          </span>
        </div>
        <h1 className="mt-6 text-xl font-bold text-slate-900">Yönetim paneli</h1>
        <p className="mt-1 text-sm text-slate-500">Devam etmek için şifrenizi girin.</p>
        <LoginForm />
      </div>
    </main>
  );
}
