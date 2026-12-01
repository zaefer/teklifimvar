import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bot, Download, FileText, Info, Mail, MessageCircle, Phone, ShieldCheck, Trash2, TriangleAlert } from "lucide-react";
import { Card, CategoryBadge, StatusBadge, btnDanger, btnSecondary, inputCls } from "@/components/admin/ui";
import { ActionButton, AddSaleForm, AutoSubmitSelect, ConfirmButton, CopyButton } from "@/components/admin/client-bits";
import { requireAdmin } from "@/lib/auth";
import {
  BUTCE_SECENEKLERI, CATEGORIES, CHANNELS, DETAIL_FIELDS, LEAD_STATUSES, LEAD_STATUS_KEYS, TESLIM_SECENEKLERI, ZAMAN_SECENEKLERI,
  formatDetailValue, optionLabel,
} from "@/lib/catalog";
import { formatBytes, formatDate, formatMoney, formatPhone, leadCode, whatsappLink, telHref } from "@/lib/format";
import { FEEDBACK_KINDS, getLead, isBigProject, leadRiskSignals, leadSummaryText, listAttachments, listSalesForLead, listSuppliers, priceFor } from "@/lib/leads";
import { extOf } from "@/lib/upload-rules";
import { site } from "@/config/site";
import { aiReviewLeadAction, deleteLeadAction, deleteSaleAction, notifyCustomerAction, saveLeadNoteAction, setLeadStatusAction } from "@/actions/admin";
import { feedbackUrl } from "@/lib/customer-mail";
import { aiReviewEnabled } from "@/lib/ai-review";
import { SaleStatusControl } from "@/components/admin/sale-status";

export async function generateMetadata({ params }: PageProps<"/admin/talepler/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: leadCode(id) };
}

export default async function LeadDetailPage({ params }: PageProps<"/admin/talepler/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const lead = await getLead(id);
  if (!lead) notFound();
  const [attachments, sales, suppliers, risks] = await Promise.all([
    listAttachments(id),
    listSalesForLead(id),
    listSuppliers({ activeOnly: true }),
    leadRiskSignals(lead),
  ]);
  const blockedReason = lead.status === "gecersiz" ? "Bu talep geçersiz olarak işaretli; firmalara iletilemez." : undefined;
  const warnCount = risks.filter((r) => r.level === "warn").length;

  const fullText = leadSummaryText(lead, { includeContact: true });
  const teaserText = leadSummaryText(lead, { includeContact: false });
  const timelineOptions = lead.category === "raf" ? ZAMAN_SECENEKLERI : TESLIM_SECENEKLERI;
  const saleIds = new Set(sales.map((s) => s.supplier_id));
  const detailRows = DETAIL_FIELDS[lead.category]
    .map((f) => ({ f, v: formatDetailValue(f, lead.details[f.key]) }))
    .filter((r) => r.v);
  const source = lead.source;

  return (
    <>
      <Link href="/admin/talepler" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-ink-900">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Talepler
      </Link>

      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CategoryBadge category={lead.category} />
            <span className="font-mono text-sm font-bold text-slate-500">{lead.code}</span>
            {lead.lang === "en" && (
              <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-800" title="Talep İngilizce siteden geldi">
                EN · İngilizce
              </span>
            )}
            <StatusBadge status={lead.status} />
            {isBigProject(lead) && (
              <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-300" title="Büyük proje ücreti uygulanır">
                Büyük proje
              </span>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900">{lead.company || lead.name}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {CATEGORIES[lead.category].label} · {lead.city}
            {lead.district ? ` / ${lead.district}` : ""} · {formatDate(lead.created_at)}
          </p>
        </div>
        <form action={setLeadStatusAction} className="flex items-center gap-2">
          <input type="hidden" name="id" value={lead.id} />
          <label htmlFor="status" className="text-sm font-semibold text-slate-600">
            Durum
          </label>
          <AutoSubmitSelect
            key={lead.status}
            name="status"
            defaultValue={lead.status}
            options={LEAD_STATUS_KEYS.map((k) => ({ value: k, label: LEAD_STATUSES[k].label }))}
            className={`${inputCls} w-auto`}
          />
          <noscript>
            <button className={btnSecondary}>Kaydet</button>
          </noscript>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <Card title="Talep detayları">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {lead.timeline && <Detail label={lead.category === "raf" ? "Zaman" : "Teslim"} value={optionLabel(timelineOptions, lead.timeline)} />}
              {lead.budget && <Detail label="Bütçe" value={optionLabel(BUTCE_SECENEKLERI, lead.budget)} />}
              {detailRows.map(({ f, v }) => (
                <Detail key={f.key} label={f.label} value={v} wide={f.multiline} mono={f.multiline} />
              ))}
              {lead.description && <Detail label="Açıklama" value={lead.description} wide />}
            </dl>
          </Card>

          <Card title={`Dosyalar (${attachments.length})`}>
            {attachments.length === 0 ? (
              <p className="text-sm text-slate-500">Dosya yüklenmemiş.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {attachments.map((a) => {
                  const isImage = [".jpg", ".jpeg", ".png", ".webp"].includes(extOf(a.stored_name));
                  return (
                    <li key={a.id} className="overflow-hidden rounded-lg border border-slate-200">
                      {isImage ? (
                        <a href={`/admin/dosya/${a.id}?goster=1`} target="_blank" className="block bg-slate-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/admin/dosya/${a.id}?goster=1`} alt={a.original_name} className="h-40 w-full object-cover" loading="lazy" />
                        </a>
                      ) : (
                        <div className="flex h-20 items-center justify-center bg-slate-50">
                          <FileText className="h-8 w-8 text-slate-400" aria-hidden />
                        </div>
                      )}
                      <div className="flex items-center gap-2 p-2.5">
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-ink-900">{a.original_name}</p>
                          <p className="text-xs text-slate-500">{formatBytes(a.size)}</p>
                        </div>
                        <a href={`/admin/dosya/${a.id}`} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-ink-900" title="İndir">
                          <Download className="h-4 w-4" aria-hidden />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card title="Firmalara iletim ve ücret">
            {sales.length > 0 && (
              <ul className="mb-5 divide-y divide-slate-100 rounded-lg border border-slate-200">
                {sales.map((s) => (
                  <li key={s.id} className="flex flex-wrap items-center gap-3 p-3">
                    <div className="min-w-0 flex-1">
                      <Link href={`/admin/firmalar/${s.supplier_id}`} className="font-semibold text-ink-900 hover:underline">
                        {s.supplier_name}
                      </Link>
                      <p className={`text-xs text-slate-500 ${s.status === "iptal" ? "line-through" : ""}`}>
                        {formatDate(s.sent_at)} · {formatMoney(s.price)}
                        {s.invoice_no ? ` · Fatura ${s.invoice_no}` : ""}
                        {s.note ? ` · ${s.note}` : ""}
                      </p>
                      {s.auto && (
                        <p className="mt-1 inline-flex items-center gap-1 rounded-md bg-sky-50 px-1.5 py-0.5 text-[11px] font-semibold text-sky-800 ring-1 ring-sky-200">
                          <Bot className="h-3 w-3" aria-hidden /> Otomatik
                          {s.email_sent_at ? ` · e-posta ${formatDate(s.email_sent_at)}` : ""}
                        </p>
                      )}
                    </div>
                    <SaleStatusControl id={s.id} status={s.status} />
                    {s.supplier_phone && (
                      <a
                        href={whatsappLink(s.supplier_phone, fullText)}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1.5 text-xs font-semibold text-white hover:brightness-95"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden /> Talebi gönder
                      </a>
                    )}
                    <form action={deleteSaleAction}>
                      <input type="hidden" name="id" value={s.id} />
                      <ConfirmButton message={`${s.supplier_name} kaydı silinsin mi?`} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                        <Trash2 className="h-4 w-4" aria-label="Sil" />
                      </ConfirmButton>
                    </form>
                  </li>
                ))}
              </ul>
            )}
            <AddSaleForm
              blockedReason={blockedReason}
              warnCount={warnCount}
              leadId={lead.id}
              currentCount={sales.length}
              max={site.maxSuppliersPerLead}
              suppliers={suppliers.map((s) => ({
                id: s.id,
                name: s.name,
                city: s.city,
                price: priceFor(s, lead),
                matches: s.categories.includes(lead.category),
                already: saleIds.has(s.id),
              }))}
            />
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="mb-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">Firmaya gönderilecek metin</p>
              <div className="flex flex-wrap gap-2">
                <CopyButton text={teaserText} label="Ön bilgi (iletişim gizli)" />
                <CopyButton text={fullText} label="Tam metin (iletişimle)" />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Önce ön bilgiyi gönderip firmanın ilgisini ve ücreti onaylatın, sonra tam metni paylaşın.
              </p>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Güvenlik kontrolü" className={warnCount ? "border-rose-300 ring-2 ring-rose-100" : ""}>
            {risks.length > 0 && (
              <ul className="mb-4 space-y-1.5 text-sm">
                {risks.map((r) => (
                  <li key={r.text} className="flex gap-2">
                    {r.level === "warn" ? (
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden />
                    ) : r.level === "ok" ? (
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                    ) : (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                    )}
                    <span className={r.level === "warn" ? "font-semibold text-rose-700" : "text-slate-700"}>{r.text}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mb-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
              <p className="font-semibold text-ink-900">Müşterinin onayları (delil)</p>
              <p className="mt-1">
                Beyan + Kullanım Koşulları:{" "}
                {lead.declaration_at ? `${formatDate(lead.declaration_at)} · sürüm ${lead.terms_version ?? "-"}` : lead.channel === "form" ? "— (eski talep)" : "— (panelden girildi)"}
              </p>
              <p>KVKK onayı: {formatDate(lead.consent_at)}</p>
              <p>
                IP: <span className="font-mono">{lead.ip ?? "-"}</span>
                {lead.user_agent ? ` · ${lead.user_agent.slice(0, 80)}` : ""}
              </p>
            </div>
            {aiReviewEnabled() ? (
              <form action={aiReviewLeadAction} className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <input type="hidden" name="id" value={lead.id} />
                <Bot className="h-4 w-4 text-slate-400" aria-hidden />
                {lead.ai_checked_at ? `Yapay zekâ kontrolü: ${formatDate(lead.ai_checked_at)}` : "Yapay zekâ henüz kontrol etmedi."}
                <button className="rounded-md px-2 py-1 font-semibold text-ink-900 ring-1 ring-slate-300 hover:bg-slate-50">
                  {lead.ai_checked_at ? "Tekrar kontrol ettir" : "Kontrol ettir"}
                </button>
              </form>
            ) : (
              <p className="mb-4 flex items-center gap-2 text-xs text-slate-500">
                <Bot className="h-4 w-4 text-slate-400" aria-hidden /> Yapay zekâ kontrolü kapalı (ANTHROPIC_API_KEY girilmemiş).
              </p>
            )}
            {risks.every((r) => r.level !== "warn") && (
              <p className="mb-3 flex items-start gap-2 text-sm text-emerald-800">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                Otomatik kontrollerde kırmızı uyarı yok.
              </p>
            )}
            <p className="text-sm font-semibold text-ink-900">İletmeden önce 30 saniyelik bakış</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-slate-600">
              <li>Firma adı gerçek mi? Google&apos;da veya Google Haritalar&apos;da bir arama yeterli.</li>
              <li>Talep mantıklı mı? Miktar, şehir ve zamanlama birbirini tutuyor mu?</li>
              <li>Kırmızı uyarı varsa emin değilseniz iletmeyin; sahteyse durumunu &quot;Geçersiz / spam&quot; yapın.</li>
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Firma sahte veya ulaşılamayan bir talebe itiraz ederse, &quot;Firmalara iletim ve ücret&quot; kartında o iletimin durumunu &quot;Ücretsiz / geçersiz&quot;
              yapın; ücret ekstreden düşer.
            </p>
          </Card>

          <Card title="Müşteri bilgilendirme ve geri bildirim">
            <ul className="space-y-1.5 text-sm text-slate-700">
              <li>
                &quot;Talebiniz iletildi&quot; e-postası:{" "}
                <strong className="text-ink-900">{lead.customer_notified_at ? formatDate(lead.customer_notified_at) : "gönderilmedi"}</strong>
              </li>
              <li>
                &quot;Teklif aldınız mı?&quot; e-postası (iletimden 7 gün sonra):{" "}
                <strong className="text-ink-900">{lead.followup_sent_at ? formatDate(lead.followup_sent_at) : "henüz gönderilmedi"}</strong>
              </li>
              <li>
                Müşterinin cevabı:{" "}
                {lead.feedback ? (
                  <strong className={lead.feedback === "aranmadim" ? "text-rose-700" : lead.feedback === "isi_verdim" ? "text-emerald-700" : "text-ink-900"}>
                    {FEEDBACK_KINDS[lead.feedback].admin}
                    {lead.feedback_supplier_id ? ` → ${sales.find((x) => x.supplier_id === lead.feedback_supplier_id)?.supplier_name ?? "firma"}` : ""}
                    {lead.feedback_at ? ` · ${formatDate(lead.feedback_at)}` : ""}
                  </strong>
                ) : (
                  <span className="text-slate-500">yok</span>
                )}
              </li>
              {lead.feedback_note && <li className="rounded-lg bg-slate-50 p-2 text-xs text-slate-600">&ldquo;{lead.feedback_note}&rdquo;</li>}
            </ul>
            {lead.email ? (
              <div className="mt-4 space-y-2">
                {sales.length > 0 && (
                  <ActionButton
                    action={notifyCustomerAction}
                    hidden={{ id: lead.id }}
                    label={lead.customer_notified_at ? "Müşteriye tekrar bildir" : "Müşteriye \"talebiniz iletildi\" e-postası gönder"}
                    pendingLabel="Gönderiliyor…"
                    className={btnSecondary}
                  />
                )}
                <p className="text-xs text-slate-500">
                  Geri bildirim bağlantısı (müşteriye WhatsApp&apos;tan da atabilirsiniz):{" "}
                  <span className="break-all font-mono text-[11px] text-slate-600">{feedbackUrl(lead)}</span>
                </p>
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-500">Müşteri e-posta bırakmadığı için otomatik e-posta gitmez.</p>
            )}
          </Card>

          <Card title="Müşteri">
            <p className="font-semibold text-ink-900">{lead.name}</p>
            {lead.company && <p className="text-sm text-slate-600">{lead.company}</p>}
            <div className="mt-4 space-y-2 text-sm">
              <a href={telHref(lead.phone)} className="flex items-center gap-2 font-medium text-ink-900 hover:underline">
                <Phone className="h-4 w-4 text-slate-400" aria-hidden /> {formatPhone(lead.phone)}
              </a>
              {lead.email && (
                <a href={`mailto:${lead.email}`} className="flex items-center gap-2 text-slate-700 hover:underline">
                  <Mail className="h-4 w-4 text-slate-400" aria-hidden /> {lead.email}
                </a>
              )}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={telHref(lead.phone)} className={btnSecondary}>
                <Phone className="h-4 w-4" aria-hidden /> Ara
              </a>
              <a
                href={whatsappLink(
                  lead.phone,
                  lead.lang === "en"
                    ? `Hello ${lead.name}, I'm contacting you about your ${CATEGORIES[lead.category].labelEn.toLowerCase()} request ${lead.code} on ${site.name}.`
                    : `Merhaba ${lead.name}, ${site.name} üzerinden oluşturduğunuz ${lead.code} numaralı ${CATEGORIES[lead.category].label.toLowerCase()} talebiniz için yazıyorum.`,
                )}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-semibold text-white hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </Card>

          <Card title="Notlarım">
            <form action={saveLeadNoteAction} className="space-y-2">
              <input type="hidden" name="id" value={lead.id} />
              <textarea
                name="note"
                rows={5}
                defaultValue={lead.admin_note ?? ""}
                placeholder="Görüşme notları: bütçe, keşif tarihi, müşterinin beklentisi…"
                className={inputCls}
              />
              <button className={btnSecondary}>Notu kaydet</button>
            </form>
          </Card>

          <Card title="Kaynak">
            <dl className="space-y-2 text-sm">
              <SourceRow label="Kanal" value={CHANNELS[lead.channel] ?? lead.channel} />
              {lead.channel === "form" && (
                <SourceRow label="Kaynak" value={source.utm_source || (source.gclid ? "google (gclid)" : "doğrudan / organik")} />
              )}
              <SourceRow label="Paylaşım izni" value={`${formatDate(lead.consent_at)}${lead.consent_note ? ` · ${lead.consent_note}` : lead.channel === "form" ? " · formda onaylandı" : ""}`} />
              <SourceRow label="Kampanya" value={source.utm_campaign} />
              <SourceRow label="Anahtar kelime" value={source.utm_term} />
              <SourceRow label="İlk sayfa" value={source.landing} />
              <SourceRow label="Yönlendiren" value={source.referrer} />
            </dl>
          </Card>

          <Card title="Talebi sil">
            <p className="text-sm text-slate-600">KVKK silme talebi veya sahte kayıt için. Dosyalar da silinir; geri alınamaz.</p>
            <form action={deleteLeadAction} className="mt-3">
              <input type="hidden" name="id" value={lead.id} />
              <ConfirmButton message={`${lead.code} ve tüm dosyaları kalıcı olarak silinsin mi?`} className={btnDanger}>
                <Trash2 className="h-4 w-4" aria-hidden /> Kalıcı olarak sil
              </ConfirmButton>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}

function Detail({ label, value, wide, mono }: { label: string; value: string; wide?: boolean; mono?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">{label}</dt>
      <dd className={`mt-1 text-sm whitespace-pre-line text-ink-900 ${mono ? "rounded-lg bg-slate-50 p-3 font-mono text-[13px]" : ""}`}>{value}</dd>
    </div>
  );
}

function SourceRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-3">
      <dt className="w-28 shrink-0 text-slate-500">{label}</dt>
      <dd className="min-w-0 break-words text-ink-900">{value}</dd>
    </div>
  );
}
