"use client";

import { useEffect } from "react";

export const SOURCE_KEY = "tv_source";

/**
 * Ziyaretçinin siteye nereden geldiğini (Google Ads, utm etiketleri, yönlendiren site)
 * tarayıcıda saklar. Talep formu bu bilgiyi talep ile birlikte gönderir; böylece
 * hangi reklamın talep getirdiğini panelden görebilirsiniz.
 */
export function SourceTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
      const fromUrl: Record<string, string> = {};
      for (const k of keys) {
        const v = params.get(k);
        if (v) fromUrl[k] = v.slice(0, 200);
      }
      const existing = window.localStorage.getItem(SOURCE_KEY);
      const isExternalRef = document.referrer && !document.referrer.startsWith(window.location.origin);
      // Yeni bir kampanya bağlantısı varsa onu yaz; yoksa ilk geliş bilgisini koru.
      if (Object.keys(fromUrl).length > 0 || !existing) {
        const data = {
          ...fromUrl,
          landing: window.location.pathname,
          referrer: isExternalRef ? document.referrer.slice(0, 200) : "",
          ts: new Date().toISOString(),
        };
        window.localStorage.setItem(SOURCE_KEY, JSON.stringify(data));
      }
    } catch {
      // Tarayıcı depolaması kapalıysa takip yapılmaz; form yine çalışır.
    }
  }, []);
  return null;
}

export function readStoredSource(): string {
  try {
    return window.localStorage.getItem(SOURCE_KEY) ?? "";
  } catch {
    return "";
  }
}
