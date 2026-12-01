"use client";

import { useActionState, useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { addSaleAction, type AdminFormState } from "@/actions/admin";
import { btnPrimary, inputCls } from "./ui";

export function CopyButton({ text, label = "Kopyala" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.prompt("Metni kopyalayın:", text);
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
    >
      {done ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      {done ? "Kopyalandı" : label}
    </button>
  );
}

/** Onay isteyen gönder düğmesi (silme gibi geri alınamaz işlemler için). */
export function ConfirmButton({ message, className, children }: { message: string; className?: string; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className={className}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}

/** Seçildiğinde formu hemen gönderen açılır liste. */
export function AutoSubmitSelect({ name, defaultValue, options, className }: { name: string; defaultValue: string; options: { value: string; label: string }[]; className?: string }) {
  return (
    <select name={name} defaultValue={defaultValue} onChange={(e) => e.currentTarget.form?.requestSubmit()} className={className}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

type SupplierOption = { id: number; name: string; price: number; matches: boolean; already: boolean; city: string | null };

export function AddSaleForm({
  leadId,
  suppliers,
  currentCount,
  max,
  blockedReason,
  warnCount = 0,
}: {
  leadId: number;
  suppliers: SupplierOption[];
  currentCount: number;
  max: number;
  blockedReason?: string;
  /** Otomatik kontrollerdeki kırmızı uyarı sayısı: varsa iletmeden önce onay kutusu istenir. */
  warnCount?: number;
}) {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(addSaleAction, {});
  const [price, setPrice] = useState("");
  useEffect(() => {
    if (state.ok) setPrice("");
  }, [state]);
  const sorted = [...suppliers].sort((a, b) => Number(b.matches) - Number(a.matches) || a.name.localeCompare(b.name, "tr"));

  if (suppliers.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        Henüz firma eklenmemiş. Önce <a href="/admin/firmalar" className="font-semibold text-ink-900 underline">Firmalar</a> sayfasından firma ekleyin.
      </p>
    );
  }

  if (blockedReason) {
    return <p className="rounded-lg bg-brand-50 p-3 text-sm font-medium text-brand-900 ring-1 ring-brand-200">{blockedReason}</p>;
  }

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="leadId" value={leadId} />
      {currentCount >= max && (
        <p className="rounded-lg bg-brand-50 p-3 text-sm text-brand-900 ring-1 ring-brand-200">
          Bu talep zaten {currentCount} firmaya iletildi. Sitede müşteriye en fazla {max} firma sözü veriliyor.
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
        <select
          name="supplierId"
          required
          defaultValue=""
          onChange={(e) => {
            const s = suppliers.find((x) => String(x.id) === e.target.value);
            setPrice(s && s.price > 0 ? String(s.price) : "");
          }}
          className={inputCls}
        >
          <option value="" disabled>
            Firma seçin…
          </option>
          {sorted.map((s) => (
            <option key={s.id} value={s.id} disabled={s.already}>
              {s.name}
              {s.city ? ` (${s.city})` : ""}
              {s.already ? " · eklendi" : s.matches ? "" : " · kategori dışı"}
            </option>
          ))}
        </select>
        <div className="relative">
          <input
            name="price"
            inputMode="numeric"
            value={price}
            onChange={(e) => setPrice(e.target.value.replace(/[^\d]/g, ""))}
            placeholder="Ücret"
            className={`${inputCls} pr-8`}
            aria-label="Talep ücreti (TL)"
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-slate-400">₺</span>
        </div>
      </div>
      <input name="note" placeholder="Not (ör. ilk 3 talep ücretsiz deneme)" maxLength={300} className={inputCls} />
      {warnCount > 0 && (
        <label className="flex items-start gap-2 rounded-lg bg-rose-50 p-3 text-sm font-medium text-rose-800 ring-1 ring-rose-200">
          <input type="checkbox" name="ack" required className="mt-0.5 h-4 w-4 shrink-0 accent-rose-600" />
          Bu talepte {warnCount} kırmızı uyarı var. Uyarıları gördüm, talebin gerçek olduğunu düşünüyorum.
        </label>
      )}
      <div className="flex items-center gap-3">
        <button disabled={pending} className={btnPrimary}>
          {pending ? "Ekleniyor…" : "Firmaya iletildi olarak kaydet"}
        </button>
        {state.error && <span className="text-sm text-rose-600">{state.error}</span>}
        {state.ok && <span className="text-sm text-emerald-700">{state.ok}</span>}
      </div>
    </form>
  );
}

/** Tek düğmeli yönetici işlemi; sonucu yanında gösterir. */
export function ActionButton({
  action,
  hidden,
  label,
  pendingLabel,
  className,
}: {
  action: (prev: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  hidden: Record<string, string | number>;
  label: string;
  pendingLabel: string;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState<AdminFormState, FormData>(action, {});
  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <button disabled={pending} className={className}>
        {pending ? pendingLabel : label}
      </button>
      {state.error && <span className="text-xs text-rose-600">{state.error}</span>}
      {state.ok && <span className="text-xs text-emerald-700">{state.ok}</span>}
    </form>
  );
}
