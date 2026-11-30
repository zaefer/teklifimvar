import { ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { formatBytes, formatDate } from "@/lib/format";
import type { ApplicationFile, SupplierApplication } from "@/lib/leads";

const KIND_LABEL: Record<string, string> = { "vergi-levhasi": "Vergi levhası", diger: "Diğer belge" };

/** Başvurunun kimlik bilgileri, belgeleri ve onay kayıtları (delil) + doğrulama kontrol listesi. */
export function ApplicationVerification({ app, files, showChecklist = true }: { app: SupplierApplication; files: ApplicationFile[]; showChecklist?: boolean }) {
  const site = app.website ? (app.website.startsWith("http") ? app.website : `https://${app.website}`) : "";
  return (
    <div className="space-y-4 text-sm">
      <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
        <Row label="Ticari unvan" value={app.legal_name} />
        <Row label="Vergi dairesi / no" value={app.tax_office || app.tax_no ? `${app.tax_office ?? "-"} / ${app.tax_no ?? "-"}` : null} mono />
        {site && (
          <div>
            <dt className="text-xs font-semibold text-slate-500">Web sitesi</dt>
            <dd>
              <a href={site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-ink-900 underline">
                {app.website} <ExternalLink className="h-3 w-3" aria-hidden />
              </a>
            </dd>
          </div>
        )}
        <Row label="Başvuru dili" value={app.lang === "en" ? "İngilizce" : "Türkçe"} />
      </dl>

      <div>
        <p className="text-xs font-semibold text-slate-500">Belgeler</p>
        {files.length === 0 ? (
          <p className="mt-1 text-slate-500">Belge yüklenmemiş.</p>
        ) : (
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {files.map((f) => (
              <li key={f.id}>
                <a
                  href={`/admin/belge/${f.id}?goster=1`}
                  target="_blank"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-medium text-ink-900 hover:bg-slate-50"
                >
                  <FileText className="h-4 w-4 text-slate-400" aria-hidden />
                  {KIND_LABEL[f.kind] ?? f.kind}: {f.original_name} <span className="text-xs text-slate-400">{formatBytes(f.size)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
        <p className="flex items-center gap-1.5 font-semibold text-ink-900">
          <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden /> Onay kayıtları (delil)
        </p>
        <ul className="mt-1.5 space-y-0.5">
          <li>Doğruluk ve yetki beyanı: {app.declaration_at ? formatDate(app.declaration_at) : "— (eski başvuru)"}</li>
          <li>
            Tedarikçi Koşulları: {app.terms_accepted_at ? `${formatDate(app.terms_accepted_at)} · sürüm ${app.terms_version ?? "-"}` : "— (eski başvuru)"}
          </li>
          <li>KVKK onayı: {formatDate(app.consent_at)}</li>
          <li>
            IP: <span className="font-mono">{app.ip ?? "-"}</span>
            {app.user_agent ? ` · ${app.user_agent.slice(0, 90)}` : ""}
          </li>
        </ul>
      </div>

      {showChecklist && (
        <div className="rounded-lg border border-brand-200 bg-brand-50/60 p-3 text-xs text-ink-800">
          <p className="font-semibold">Firmayı eklemeden önce kontrol edin</p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
            <li>Vergi levhasındaki unvan ve vergi no, formdakiyle aynı mı? (GİB İnternet Vergi Dairesi&apos;nden doğrulayabilirsiniz.)</li>
            <li>Ticaret Sicili Gazetesi&apos;nde firma ve yetkili kişi kayıtlı mı?</li>
            <li>Firmanın sabit hattını kendiniz bulup arayın; adres ve web sitesi gerçek mi?</li>
            <li>Sözleşme imzalanmadan ve ilk ay üyelik ücreti ödenmeden talep iletmeyin.</li>
          </ul>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string | null | undefined; mono?: boolean }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-slate-500">{label}</dt>
      <dd className={`font-medium text-ink-900 ${mono ? "font-mono" : ""}`}>{value || "—"}</dd>
    </div>
  );
}
