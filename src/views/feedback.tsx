import Link from "next/link";
import { CircleCheck, TriangleAlert } from "lucide-react";
import { PublicShell } from "@/components/site-chrome";
import { submitFeedback } from "@/actions/feedback";
import { CATEGORIES } from "@/lib/catalog";
import { verifyFeedbackToken } from "@/lib/feedback-token";
import { FEEDBACK_KINDS, getLead, listSalesForLead, type FeedbackKind } from "@/lib/leads";
import { pageAlternates, pagePath, type Lang } from "@/i18n";

const T = {
  tr: {
    title: "Talebiniz nasıl gidiyor?",
    invalid: "Bu bağlantı geçersiz. E-postadaki bağlantıyı eksiksiz açtığınızdan emin olun.",
    home: "Ana sayfaya dön",
    intro: (code: string, cat: string, firms: string) => `${code} numaralı ${cat} talebinizi ${firms} firmalarına iletmiştik.`,
    question: "Durumu seçin",
    which: "İşi hangi firmaya verdiniz? (isteğe bağlı)",
    note: "Eklemek istedikleriniz (isteğe bağlı)",
    notePh: "Ör. Firma çok hızlı döndü / Teklif çok yüksekti…",
    submit: "Gönder",
    thanks: "Teşekkürler! Cevabınız kaydedildi.",
    current: "Kayıtlı cevabınız:",
    change: "Dilerseniz cevabınızı aşağıdan güncelleyebilirsiniz.",
    error: "Lütfen bir seçenek işaretleyin.",
  },
  en: {
    title: "How is your request going?",
    invalid: "This link is invalid. Please make sure you opened the full link from the email.",
    home: "Back to the home page",
    intro: (code: string, cat: string, firms: string) => `We sent your ${cat} request ${code} to ${firms}.`,
    question: "Choose the status",
    which: "Which supplier did you award the job to? (optional)",
    note: "Anything to add? (optional)",
    notePh: "e.g. The supplier replied very quickly / The quote was too high…",
    submit: "Send",
    thanks: "Thank you! Your answer has been saved.",
    current: "Your saved answer:",
    change: "You can update your answer below if you like.",
    error: "Please choose an option.",
  },
} as const;

const CAT_EN = { raf: "warehouse racking", otomasyon: "automation & electrical" } as const;

export async function FeedbackView({ lang, t: token, ok, err }: { lang: Lang; t?: unknown; ok?: unknown; err?: unknown }) {
  const s = T[lang];
  const id = verifyFeedbackToken(token);
  const lead = id ? await getLead(id) : null;
  const sales = lead ? (await listSalesForLead(lead.id)).filter((x) => x.status !== "iptal") : [];

  return (
    <PublicShell lang={lang} alternates={pageAlternates("feedback")}>
      <section className="mx-auto max-w-xl px-4 py-14 sm:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-ink-900/5 sm:p-10">
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">{s.title}</h1>
          {!lead ? (
            <>
              <p className="mt-4 text-slate-600">{s.invalid}</p>
              <Link href={pagePath(lang, "home")} className="mt-6 inline-block font-semibold text-ink-900 underline">
                {s.home}
              </Link>
            </>
          ) : (
            <>
              <p className="mt-3 text-slate-600">
                {s.intro(lead.code, lang === "en" ? CAT_EN[lead.category] : CATEGORIES[lead.category].label.toLocaleLowerCase("tr"), sales.map((x) => x.supplier_name).join(", ") || "-")}
              </p>
              {ok === "1" && (
                <p className="mt-5 flex items-start gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-medium text-emerald-900 ring-1 ring-emerald-200">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {s.thanks}
                </p>
              )}
              {err === "1" && (
                <p role="alert" className="mt-5 flex items-start gap-2 rounded-xl bg-rose-50 p-4 text-sm font-medium text-rose-800 ring-1 ring-rose-200">
                  <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {s.error}
                </p>
              )}
              {lead.feedback && ok !== "1" && (
                <p className="mt-5 text-sm text-slate-600">
                  {s.current} <strong className="text-ink-900">{FEEDBACK_KINDS[lead.feedback][lang]}</strong>. {s.change}
                </p>
              )}
              <form action={submitFeedback} className="mt-6 space-y-5">
                <input type="hidden" name="t" value={String(token)} />
                <fieldset>
                  <legend className="mb-2 text-sm font-semibold text-ink-800">{s.question}</legend>
                  <div className="space-y-2">
                    {(Object.keys(FEEDBACK_KINDS) as FeedbackKind[]).map((k) => (
                      <label
                        key={k}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 bg-white p-3.5 text-sm font-semibold text-ink-900 has-checked:border-brand-500 has-checked:bg-brand-50 has-checked:ring-2 has-checked:ring-brand-500/40"
                      >
                        <input type="radio" name="kind" value={k} defaultChecked={lead.feedback === k} required className="h-4 w-4 accent-brand-500" />
                        {FEEDBACK_KINDS[k][lang]}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {sales.length > 0 && (
                  <fieldset>
                    <legend className="mb-2 text-sm font-semibold text-ink-800">{s.which}</legend>
                    <div className="flex flex-wrap gap-2">
                      {sales.map((x) => (
                        <label key={x.supplier_id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm has-checked:border-brand-500 has-checked:bg-brand-50">
                          <input type="radio" name="supplier" value={x.supplier_id} defaultChecked={lead.feedback_supplier_id === x.supplier_id} className="h-4 w-4 accent-brand-500" />
                          {x.supplier_name}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
                <div>
                  <label htmlFor="fb-note" className="mb-1.5 block text-sm font-semibold text-ink-800">
                    {s.note}
                  </label>
                  <textarea
                    id="fb-note"
                    name="note"
                    rows={3}
                    maxLength={1000}
                    defaultValue={lead.feedback_note ?? ""}
                    placeholder={s.notePh}
                    className="block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[15px] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40 focus:outline-none"
                  />
                </div>
                <button className="w-full rounded-xl bg-brand-500 px-6 py-3.5 text-base font-extrabold text-ink-950 hover:bg-brand-400">{s.submit}</button>
              </form>
            </>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
