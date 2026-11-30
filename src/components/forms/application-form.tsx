"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useState } from "react";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { submitApplication, type FormState } from "@/actions/lead";
import { CATEGORY_KEYS, ILLER, categoryLabel } from "@/lib/catalog";
import { useDict, useLang } from "@/i18n/client";
import { pagePath } from "@/i18n/config";
import { CheckboxLine, ChoiceCards, FieldErrorsContext, FileField, FormSection, SelectField, TextArea, TextField } from "./fields";

const DOC_ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp,.heic,.heif";

const initial: FormState = {};

export function ApplicationForm() {
  const [state, formAction, pending] = useActionState(submitApplication, initial);
  const [startedAt, setStartedAt] = useState("");
  const lang = useLang();
  const d = useDict();
  const t = d.supplier.form;
  useEffect(() => setStartedAt(String(Date.now())), []);

  return (
    <FieldErrorsContext value={state.fieldErrors ?? {}}>
      <form
        action={formAction}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          startTransition(() => formAction(fd));
        }}
        noValidate
        className="space-y-8"
      >
        <input type="hidden" name="_t" value={startedAt} />
        <input type="hidden" name="lang" value={lang} />
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <FormSection step={1} title={t.s1}>
          <TextField name="company" label={t.company} autoComplete="organization" />
          <TextField name="legal_name" label={t.legalName} placeholder={t.legalNamePh} />
          <TextField name="tax_office" label={t.taxOffice} />
          <TextField name="tax_no" label={t.taxNo} inputMode="numeric" maxLength={14} help={t.taxNoHelp} />
          <TextField name="contact_name" label={t.contact} autoComplete="name" />
          <TextField name="phone" label={t.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder={d.form.contact.phonePh} />
          <TextField name="email" label={t.email} optional type="email" autoComplete="email" />
          <SelectField name="city" label={t.city} options={ILLER} optional placeholder={d.form.selectProvince} />
          <TextField name="website" label={t.website} optional inputMode="url" placeholder="www.firmaniz.com" />
        </FormSection>
        <FormSection step={2} title={t.s2}>
          <ChoiceCards
            name="categories"
            label={t.categories}
            type="checkbox"
            options={CATEGORY_KEYS.map((k) => ({ value: k, label: categoryLabel(k, lang) }))}
          />
          <TextArea name="message" label={t.message} optional placeholder={t.messagePh} maxLength={2000} />
        </FormSection>
        <FormSection step={3} title={t.s3} hint={t.s3Hint}>
          <FileField name="vergiLevhasi" label={t.taxDoc} accept={DOC_ACCEPT} help={t.taxDocHelp} optional={false} multiple={false} />
          <FileField name="belgeler" label={t.otherDocs} accept={DOC_ACCEPT} help={t.otherDocsHelp} />
          <CheckboxLine name="declaration">{t.declaration}</CheckboxLine>
          <CheckboxLine name="terms">
            {t.termsA}
            {t.termsA ? " " : ""}
            <Link href={pagePath(lang, "supplierTerms")} target="_blank" className="font-semibold text-ink-900 underline">
              {t.termsLink}
            </Link>
            {t.termsB}
          </CheckboxLine>
          <CheckboxLine name="consent">
            <Link href={pagePath(lang, "kvkk")} target="_blank" className="font-semibold text-ink-900 underline">
              {t.consentA}
            </Link>
            {t.consentB}
          </CheckboxLine>
          <p className="flex items-center gap-1.5 text-xs text-slate-500 sm:col-span-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {t.evidence}
          </p>
        </FormSection>
        {state.error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
            {state.error}
          </div>
        )}
        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-ink-950 px-6 py-4 text-base font-bold text-white hover:bg-ink-800 disabled:opacity-70"
        >
          {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
          {pending ? t.sending : t.submit}
          {!pending && <ArrowRight className="h-5 w-5" aria-hidden />}
        </button>
      </form>
    </FieldErrorsContext>
  );
}
