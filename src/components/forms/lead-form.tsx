"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { submitLead, type FormState } from "@/actions/lead";
import { readStoredSource } from "@/components/source-tracker";
import { ILLER, type CategoryKey } from "@/lib/catalog";
import { CheckboxLine, FieldErrorsContext, FormSection, SelectField, TextArea, TextField } from "./fields";
import { useDict, useLang } from "@/i18n/client";
import { pagePath } from "@/i18n/config";

const initial: FormState = {};

/** Talep formu iskeleti: kategoriye özel alanlar `children` olarak gelir, iletişim ve onay bölümü ortaktır. */
export function LeadForm({
  category,
  children,
  descriptionLabel,
  descriptionPlaceholder,
  contactStep,
}: {
  category: CategoryKey;
  children: React.ReactNode;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  contactStep: number;
}) {
  const [state, formAction, pending] = useActionState(submitLead, initial);
  const lang = useLang();
  const t = useDict().form;
  const [startedAt, setStartedAt] = useState("");
  const errorRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => setStartedAt(String(Date.now())), []);

  useEffect(() => {
    if (!state.error) return;
    const firstKey = Object.keys(state.fieldErrors ?? {})[0];
    const target = firstKey ? formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`) : null;
    (target?.closest("div") ?? errorRef.current)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    // Formu kendimiz gönderiyoruz ki hata olduğunda girilen bilgiler ve seçilen dosyalar silinmesin.
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("source", readStoredSource());
    startTransition(() => formAction(fd));
  }

  return (
    <FieldErrorsContext value={state.fieldErrors ?? {}}>
      <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="space-y-8">
        <input type="hidden" name="category" value={category} />
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="_t" value={startedAt} />
        <input type="hidden" name="source" value="" />
        {/* Botları yakalamak için gizli alan: insanlar görmez, doldurmaz. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Web siteniz
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {children}

        <FormSection step={contactStep} title={t.contact.title} hint={t.contact.hint}>
          <TextArea name="description" label={descriptionLabel} optional placeholder={descriptionPlaceholder} maxLength={3000} />
          <TextField name="name" label={t.contact.name} autoComplete="name" placeholder={t.contact.namePh} />
          <TextField name="company" label={t.contact.company} autoComplete="organization" placeholder={t.contact.companyPh} />
          <TextField name="phone" label={t.contact.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder={t.contact.phonePh} />
          <TextField name="email" label={t.contact.email} optional type="email" inputMode="email" autoComplete="email" placeholder={t.contact.emailPh} />
          <SelectField name="city" label={t.contact.city} options={ILLER} placeholder={t.selectProvince} />
          <TextField name="district" label={t.contact.district} optional placeholder={t.contact.districtPh} />
          <TextField name="tax_no" label={t.contact.taxNo} optional inputMode="numeric" maxLength={14} help={t.contact.taxNoHelp} />
          <CheckboxLine name="declaration">
            {t.declarationA}
            {t.declarationA ? " " : ""}
            <Link href={pagePath(lang, "terms")} target="_blank" className="font-semibold text-ink-900 underline">
              {t.declarationLink}
            </Link>
            {t.declarationB}
          </CheckboxLine>
          <CheckboxLine name="consent">
            <Link href={pagePath(lang, "kvkk")} target="_blank" className="font-semibold text-ink-900 underline">
              {t.contact.consentA}
            </Link>
            {t.contact.consentB}
          </CheckboxLine>
        </FormSection>

        {state.error && (
          <div ref={errorRef} role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
            {state.error}
          </div>
        )}

        <div className="space-y-3">
          <button
            type="submit"
            disabled={pending}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-base font-extrabold text-ink-950 shadow-sm ring-1 ring-brand-500/60 transition hover:bg-brand-400 disabled:cursor-wait disabled:opacity-70"
          >
            {pending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> {t.sending}
              </>
            ) : (
              <>
                {t.submit} <ArrowRight className="h-5 w-5" aria-hidden />
              </>
            )}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden />
            {t.footnote}
          </p>
          <p className="text-center text-xs text-slate-500">{t.evidence}</p>
        </div>
      </form>
    </FieldErrorsContext>
  );
}
