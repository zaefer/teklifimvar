"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white hover:bg-ink-800"
    >
      <Printer className="h-4 w-4" aria-hidden /> Yazdır / PDF olarak kaydet
    </button>
  );
}
