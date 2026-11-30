import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Sayfa bulunamadı / Page not found · Sana Teklifim Var",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="tr" className="h-full antialiased">
      <body>
        {/* Arka plan bir kapsayıcıya verilir (genel body stili sınıfları ezmesin diye). */}
        <div className="flex min-h-screen items-center justify-center bg-ink-950 px-4 text-white">
          <main className="max-w-md text-center">
            <p className="text-6xl font-extrabold text-brand-400">404</p>
            <h1 className="mt-4 text-2xl font-extrabold">Aradığınız sayfa bulunamadı.</h1>
            <p className="mt-1 text-ink-200" lang="en">
              The page you are looking for could not be found.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="/" className="rounded-xl bg-brand-500 px-5 py-3 font-extrabold text-ink-950 hover:bg-brand-400">
                Ana sayfa
              </a>
              <a href="/en" lang="en" className="rounded-xl bg-white/10 px-5 py-3 font-bold ring-1 ring-white/20 hover:bg-white/15">
                Home (English)
              </a>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
