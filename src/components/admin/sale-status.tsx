import { SALE_STATUSES, SALE_STATUS_KEYS, type SaleStatus } from "@/lib/catalog";
import { setFeeStatusAction, setSaleStatusAction } from "@/app/admin/actions";
import { AutoSubmitSelect } from "./client-bits";

/** Bir iletimin ücret durumunu değiştiren küçük açılır liste (seçince kaydeder). */
export function SaleStatusControl({ id, status }: { id: number; status: SaleStatus }) {
  const s = SALE_STATUSES[status];
  return (
    <form action={setSaleStatusAction}>
      <input type="hidden" name="id" value={id} />
      <AutoSubmitSelect
        key={status}
        name="status"
        defaultValue={status}
        options={SALE_STATUS_KEYS.map((k) => ({ value: k, label: SALE_STATUSES[k].label }))}
        className={`cursor-pointer appearance-none rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset no-underline ${s.className.replace("line-through", "")}`}
      />
    </form>
  );
}

export function SaleStatusBadge({ status }: { status: SaleStatus }) {
  const s = SALE_STATUSES[status];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ring-inset ${s.className}`}>{s.label}</span>;
}

/** Aylık üyelik ücretinin durumunu değiştiren açılır liste. */
export function FeeStatusControl({ supplierId, month, status }: { supplierId: number; month: string; status: SaleStatus }) {
  const s = SALE_STATUSES[status];
  return (
    <form action={setFeeStatusAction}>
      <input type="hidden" name="supplierId" value={supplierId} />
      <input type="hidden" name="month" value={month} />
      <AutoSubmitSelect
        key={status}
        name="status"
        defaultValue={status}
        options={SALE_STATUS_KEYS.map((k) => ({ value: k, label: SALE_STATUSES[k].label }))}
        className={`cursor-pointer appearance-none rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset no-underline ${s.className.replace("line-through", "")}`}
      />
    </form>
  );
}
