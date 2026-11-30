"use client";

import { useActionState } from "react";
import { createSupplierAction, updateSupplierAction, type AdminFormState } from "@/app/admin/actions";
import { CATEGORIES, CATEGORY_KEYS, type CategoryKey } from "@/lib/catalog";
import { btnPrimary, inputCls } from "./ui";

export type SupplierFormValues = {
  id?: number;
  applicationId?: number;
  name?: string;
  contact_name?: string | null;
  phone?: string | null;
  email?: string | null;
  city?: string | null;
  categories?: CategoryKey[];
  prices?: Partial<Record<CategoryKey, number>>;
  notes?: string | null;
  active?: boolean;
};

export function SupplierForm({ values = {}, submitLabel }: { values?: SupplierFormValues; submitLabel: string }) {
  const isEdit = Boolean(values.id);
  const [state, action, pending] = useActionState<AdminFormState, FormData>(isEdit ? updateSupplierAction : createSupplierAction, {});
  const field = "mb-1 block text-xs font-semibold text-slate-600";
  return (
    <form action={action} className="space-y-4">
      {values.id && <input type="hidden" name="id" value={values.id} />}
      {values.applicationId && <input type="hidden" name="applicationId" value={values.applicationId} />}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={field} htmlFor="s-name">Firma adı *</label>
          <input id="s-name" name="name" required defaultValue={values.name ?? ""} className={inputCls} />
        </div>
        <div>
          <label className={field} htmlFor="s-contact">Yetkili</label>
          <input id="s-contact" name="contact_name" defaultValue={values.contact_name ?? ""} className={inputCls} />
        </div>
        <div>
          <label className={field} htmlFor="s-phone">Telefon (WhatsApp)</label>
          <input id="s-phone" name="phone" inputMode="tel" defaultValue={values.phone ?? ""} placeholder="0532 123 45 67" className={inputCls} />
        </div>
        <div>
          <label className={field} htmlFor="s-email">E-posta</label>
          <input id="s-email" name="email" type="email" defaultValue={values.email ?? ""} className={inputCls} />
        </div>
        <div>
          <label className={field} htmlFor="s-city">Şehir / bölge</label>
          <input id="s-city" name="city" defaultValue={values.city ?? ""} placeholder="Ör. İstanbul, Kocaeli" className={inputCls} />
        </div>
      </div>
      <div>
        <p className={field}>Kategoriler ve talep başı ücret</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {CATEGORY_KEYS.map((k) => (
            <div key={k} className="flex items-center gap-3 rounded-lg border border-slate-200 p-2.5">
              <label className="flex flex-1 items-center gap-2 text-sm font-semibold text-slate-800">
                <input type="checkbox" name="categories" value={k} defaultChecked={values.categories?.includes(k)} className="h-4 w-4 accent-amber-500" />
                {CATEGORIES[k].label}
              </label>
              <div className="relative w-28">
                <input
                  name={`price_${k}`}
                  inputMode="numeric"
                  defaultValue={values.prices?.[k] ?? ""}
                  placeholder="Ücret"
                  aria-label={`${CATEGORIES[k].label} talep ücreti`}
                  className={`${inputCls} pr-7`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-sm text-slate-400">₺</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <label className={field} htmlFor="s-notes">Notlar (anlaşma koşulları, hizmet bölgesi…)</label>
        <textarea id="s-notes" name="notes" rows={3} defaultValue={values.notes ?? ""} className={inputCls} />
      </div>
      {isEdit && (
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input type="checkbox" name="active" defaultChecked={values.active} className="h-4 w-4 accent-amber-500" />
          Aktif (talep iletilebilir)
        </label>
      )}
      <div className="flex items-center gap-3">
        <button disabled={pending} className={btnPrimary}>
          {pending ? "Kaydediliyor…" : submitLabel}
        </button>
        {state.error && <span className="text-sm text-rose-600">{state.error}</span>}
        {state.ok && <span className="text-sm text-emerald-700">{state.ok}</span>}
      </div>
    </form>
  );
}
