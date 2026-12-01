import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth-token";
import { COMING_SOON_PATH, comingSoonEnabled } from "@/config/launch";

/** "Çok yakında" modunda da herkese açık kalan adresler (paylaşım görselleri, ikonlar, robots vb.). */
const ALWAYS_OPEN = /^\/(?:_next\/|fonts\/|favicon\.ico$|icon\.svg$|logo\.png$|robots\.txt$|sitemap\.xml$|llms\.txt$|geri-bildirim$|en\/feedback$|firma-sunumu$)|\/(?:opengraph|twitter)-image/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  // Yönetim paneli: oturumsuz erişimi giriş sayfasına yönlendir (asıl kontrol sayfa ve işlemlerde de yapılır).
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname.startsWith("/admin/giris") || isAdmin) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = "/admin/giris";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (comingSoonEnabled()) {
    if (pathname === COMING_SOON_PATH || ALWAYS_OPEN.test(pathname)) return NextResponse.next();
    if (isAdmin) {
      // Yönetici gerçek siteyi görür; bu yanıt önbelleklenip ziyaretçilere gösterilmesin.
      const res = NextResponse.next();
      res.headers.set("Cache-Control", "private, no-store");
      return res;
    }
    const url = request.nextUrl.clone();
    url.pathname = COMING_SOON_PATH;
    url.search = "";
    const res = NextResponse.rewrite(url);
    res.headers.set("X-Robots-Tag", "noindex");
    return res;
  }

  // Site açıkken "çok yakında" adresi ana sayfaya gider.
  if (pathname === COMING_SOON_PATH) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  // Statik dosyalar hariç tüm adresler.
  matcher: ["/((?!_next/static|_next/image|fonts/).*)"],
};
