"use client";

import { useActionState } from "react";
import { invoiceMonthAction, payMonthAction, type AdminFormState } from "@/app/admin/actions";
import { btnPrimary, btnSecondary, inputCls } from "./ui";

/** Aylık ekstre için toplu işlemler: faturalandı ve ödendi olarak işaretleme. */
export function MonthActions({ supplierId, month, today, canInvoice, canPay }: { supplierId: number; month: string; today: string; canInvoice: boolean; canPay: boolean }) {
  const [inv, invAction, invPending] = useActionState<AdminFormState, FormData>(invoiceMonthAction, {});
  const [pay, payAction, payPending] = useActionState<AdminFormState, FormData>(payMonthAction, {});
  return (
    <div className="space-y-5">
      <form action={invAction} className="space-y-2">
        <input type="hidden" name="supplierId" value={supplierId} />
        <input type="hidden" name="month" value={month} />
        <p className="text-sm font-semibold text-ink-900">Faturayı kestim</p>
        <div className="grid grid-cols-2 gap-2">
          <input name="invoiceNo" placeholder="Fatura no" maxLength={50} className={inputCls} disabled={!canInvoice} aria-label="Fatura numarası" />
          <input name="invoiceDate" type="date" defaultValue={today} className={inputCls} disabled={!canInvoice} aria-label="Fatura tarihi" />
        </div>
        <button disabled={invPending || !canInvoice} className={`${btnPrimary} w-full`}>
          {invPending ? "Kaydediliyor…" : "Faturalandı olarak işaretle"}
        </button>
        {inv.error && <p className="text-sm text-rose-600">{inv.error}</p>}
        {inv.ok && <p className="text-sm text-emerald-700">{inv.ok}</p>}
      </form>
      <form action={payAction} className="space-y-2 border-t border-slate-100 pt-4">
        <input type="hidden" name="supplierId" value={supplierId} />
        <input type="hidden" name="month" value={month} />
        <p className="text-sm font-semibold text-ink-900">Ödeme geldi</p>
        <button disabled={payPending || !canPay} className={`${btnSecondary} w-full`}>
          {payPending ? "Kaydediliyor…" : "Bu ayın tamamını ödendi yap"}
        </button>
        {pay.error && <p className="text-sm text-rose-600">{pay.error}</p>}
        {pay.ok && <p className="text-sm text-emerald-700">{pay.ok}</p>}
      </form>
    </div>
  );
}
