"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { submitApplication, type FormState } from "@/app/actions/lead";
import { CATEGORIES, CATEGORY_KEYS, ILLER } from "@/lib/catalog";
import { CheckboxLine, ChoiceCards, FieldErrorsContext, FormSection, SelectField, TextArea, TextField } from "./fields";

const initial: FormState = {};

export function ApplicationForm() {
  const [state, formAction, pending] = useActionState(submitApplication, initial);
  const [startedAt, setStartedAt] = useState("");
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
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <FormSection step={1} title="Firma bilgileri">
          <TextField name="company" label="Firma adı" autoComplete="organization" />
          <TextField name="contact_name" label="Yetkili ad soyad" autoComplete="name" />
          <TextField name="phone" label="Telefon" type="tel" inputMode="tel" autoComplete="tel" placeholder="0532 123 45 67" />
          <TextField name="email" label="E-posta" optional type="email" autoComplete="email" />
          <SelectField name="city" label="Merkez (il)" options={ILLER} optional placeholder="İl seçin" />
        </FormSection>
        <FormSection step={2} title="Hizmet alanınız">
          <ChoiceCards
            name="categories"
            label="Hangi kategorilerde teklif vermek istersiniz?"
            type="checkbox"
            options={CATEGORY_KEYS.map((k) => ({ value: k, label: CATEGORIES[k].label }))}
          />
          <TextArea name="message" label="Hizmet bölgeniz ve uzmanlığınız" optional placeholder="Ör. Marmara bölgesinde palet rafı ve mezanin; montaj ekibimiz var…" maxLength={2000} />
          <CheckboxLine name="consent">
            <Link href="/kvkk" target="_blank" className="font-semibold text-slate-900 underline">
              KVKK Aydınlatma Metni
            </Link>
            &apos;ni okudum, başvurumun değerlendirilmesi için bilgilerimin işlenmesini kabul ediyorum.
          </CheckboxLine>
        </FormSection>
        {state.error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
            {state.error}
          </div>
        )}
        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 text-base font-bold text-white hover:bg-slate-800 disabled:opacity-70"
        >
          {pending ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
          {pending ? "Gönderiliyor…" : "Başvuruyu gönder"}
          {!pending && <ArrowRight className="h-5 w-5" aria-hidden />}
        </button>
      </form>
    </FieldErrorsContext>
  );
}
