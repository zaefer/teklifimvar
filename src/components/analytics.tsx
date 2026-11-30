"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { analytics } from "@/config/site";
import { useDict, useLang } from "@/i18n/client";
import { pagePath } from "@/i18n/config";

const CONSENT_KEY = "tv_cookie_consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const enabled = Boolean(analytics.gaId || analytics.adsId);

/**
 * Google Analytics / Google Ads etiketi yalnızca ziyaretçi çerezleri kabul ederse yüklenir
 * (KVKK çerez rehberi gereği pazarlama/analiz çerezleri için onay alınır).
 */
function initGtag() {
  if (!enabled || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  if (analytics.gaId) window.gtag("config", analytics.gaId);
  if (analytics.adsId) window.gtag("config", analytics.adsId);
}

export function Analytics() {
  const lang = useLang();
  const t = useDict().consent;
  const [consent, setConsent] = useState<"granted" | "denied" | null | "unknown">("unknown");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(CONSENT_KEY);
    } catch {}
    // gtag hemen hazırlanır ki aynı sayfadaki dönüşüm olayı kaybolmasın.
    if (stored === "granted") initGtag();
    setConsent(stored === "granted" || stored === "denied" ? stored : null);
  }, []);

  function choose(v: "granted" | "denied") {
    try {
      window.localStorage.setItem(CONSENT_KEY, v);
    } catch {}
    if (v === "granted") initGtag();
    setConsent(v);
  }

  if (!enabled) return null;

  return (
    <>
      {consent === "granted" && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${analytics.gaId || analytics.adsId}`} strategy="afterInteractive" />
      )}
      {consent === null && (
        <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:inset-x-auto sm:right-4 sm:left-4">
          <p className="text-sm text-slate-700">
            {t.text}{" "}
            <Link href={pagePath(lang, "kvkk")} className="font-medium text-ink-900 underline">
              {t.link}
            </Link>
            .
          </p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => choose("granted")} className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white hover:bg-ink-800">
              {t.accept}
            </button>
            <button onClick={() => choose("denied")} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              {t.reject}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Teşekkür sayfasında dönüşüm (talep) olayını bir kez gönderir. */
export function trackConversion(leadNo: string, category: string) {
  // Düzen (layout) bileşeni gtag'i hazırladıktan sonra çalışsın diye bir tur ertelenir.
  setTimeout(() => {
    try {
      const key = `tv_conv_${leadNo || "x"}`;
      if (window.sessionStorage.getItem(key)) return;
      if (!window.gtag) return;
      window.sessionStorage.setItem(key, "1");
      window.gtag("event", "generate_lead", { lead_category: category, lead_no: leadNo });
      if (analytics.adsId && analytics.adsConversionLabel) {
        window.gtag("event", "conversion", { send_to: `${analytics.adsId}/${analytics.adsConversionLabel}`, transaction_id: leadNo });
      }
    } catch {}
  }, 0);
}
