"use client";

import { useActionState } from "react";
import { createSupplierAction, updateSupplierAction, type AdminFormState } from "@/actions/admin";
import { CATEGORIES, CATEGORY_KEYS, type CategoryKey } from "@/lib/catalog";
import { btnPrimary, inputCls } from "./ui";

const DEFAULT_MONTHLY_FEE = 1000;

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
  legal_name?: string | null;
  tax_office?: string | null;
  tax_no?: string | null;
  billing_address?: string | null;
  agreement_date?: string | null;
  payment_days?: number;
  monthly_fee?: number;
  fee_waive_if_no_leads?: boolean;
  auto_forward?: boolean;
  prices_big?: Partial<Record<CategoryKey, number>>;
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
      <div className="rounded-lg border border-brand-200 bg-brand-50/60 p-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm font-semibold text-ink-800" htmlFor="s-fee">
            Aylık üyelik ücreti
          </label>
          <div className="relative w-32">
            <input
              id="s-fee"
              name="monthly_fee"
              inputMode="numeric"
              defaultValue={values.monthly_fee ?? (isEdit ? 0 : DEFAULT_MONTHLY_FEE)}
              className={`${inputCls} pr-7`}
            />
            <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-sm text-slate-400">₺</span>
          </div>
          <span className="text-xs text-slate-500">KDV hariç · 0 = üyelik yok</span>
        </div>
        <label className="mt-2.5 flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" name="fee_waive_if_no_leads" defaultChecked={values.fee_waive_if_no_leads ?? true} className="h-4 w-4 accent-brand-500" />
          Talep iletilmeyen ay üyelik ücreti alınmaz
        </label>
      </div>
      <label className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50/60 p-3 text-sm text-slate-700">
        <input type="checkbox" name="auto_forward" defaultChecked={values.auto_forward ?? false} className="mt-0.5 h-4 w-4 accent-sky-600" />
        <span>
          <span className="font-semibold text-ink-800">Uygun talepleri otomatik e-postayla gönder</span>
          <span className="mt-0.5 block text-xs text-slate-500">
            Yapay zekâ ve otomatik kontrollerden geçen talepler bu firmaya kendiliğinden e-postayla gider ve talep ücreti yazılır.
            E-posta adresi gerekli.
          </span>
        </span>
      </label>
      <div>
        <p className={field}>Kategoriler ve talep başı ücret (KDV hariç)</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {CATEGORY_KEYS.map((k) => (
            <div key={k} className="rounded-lg border border-slate-200 p-2.5">
              <label className="flex items-center gap-2 text-sm font-semibold text-ink-800">
                <input type="checkbox" name="categories" value={k} defaultChecked={values.categories?.includes(k)} className="h-4 w-4 accent-brand-500" />
                {CATEGORIES[k].label}
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {([
                  ["price", "Normal talep", values.prices?.[k]],
                  ["price_big", "Büyük proje", values.prices_big?.[k]],
                ] as const).map(([prefix, label, v]) => (
                  <div key={prefix}>
                    <span className="mb-0.5 block text-[11px] font-semibold text-slate-500">{label}</span>
                    <div className="relative">
                      <input
                        name={`${prefix}_${k}`}
                        inputMode="numeric"
                        defaultValue={v ?? ""}
                        placeholder="Ücret"
                        aria-label={`${CATEGORIES[k].label} · ${label} ücreti`}
                        className={`${inputCls} pr-7`}
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-sm text-slate-400">₺</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-slate-500">
          Büyük proje: raf için mezanin, 1.000+ palet, 3.000 m²+ depo veya 500.000 TL+ bütçe; otomasyon için proje veya pano imalatı.
          Boş bırakılırsa normal ücret uygulanır.
        </p>
      </div>
      <details className="group rounded-lg border border-slate-200 p-3" open={Boolean(values.legal_name || values.tax_no)}>
        <summary className="cursor-pointer text-sm font-semibold text-ink-800">
          Fatura ve anlaşma bilgileri <span className="font-normal text-slate-400">(ekstrede görünür)</span>
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={field} htmlFor="s-legal">Ticari unvan</label>
            <input id="s-legal" name="legal_name" defaultValue={values.legal_name ?? ""} placeholder="Ör. Raftürk Depo Sistemleri San. Tic. Ltd. Şti." className={inputCls} />
          </div>
          <div>
            <label className={field} htmlFor="s-taxoffice">Vergi dairesi</label>
            <input id="s-taxoffice" name="tax_office" defaultValue={values.tax_office ?? ""} className={inputCls} />
          </div>
          <div>
            <label className={field} htmlFor="s-taxno">Vergi no / TCKN</label>
            <input id="s-taxno" name="tax_no" inputMode="numeric" defaultValue={values.tax_no ?? ""} className={inputCls} />
          </div>
          <div className="sm:col-span-2">
            <label className={field} htmlFor="s-billaddr">Fatura adresi</label>
            <textarea id="s-billaddr" name="billing_address" rows={2} defaultValue={values.billing_address ?? ""} className={inputCls} />
          </div>
          <div>
            <label className={field} htmlFor="s-agree">Anlaşma tarihi</label>
            <input id="s-agree" name="agreement_date" type="date" defaultValue={values.agreement_date ?? ""} className={inputCls} />
          </div>
          <div>
            <label className={field} htmlFor="s-days">Ödeme vadesi (gün)</label>
            <input id="s-days" name="payment_days" inputMode="numeric" defaultValue={values.payment_days ?? 15} className={inputCls} />
          </div>
        </div>
      </details>
      <div>
        <label className={field} htmlFor="s-notes">Notlar (anlaşma koşulları, hizmet bölgesi…)</label>
        <textarea id="s-notes" name="notes" rows={3} defaultValue={values.notes ?? ""} className={inputCls} />
      </div>
      {isEdit && (
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input type="checkbox" name="active" defaultChecked={values.active} className="h-4 w-4 accent-brand-500" />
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
