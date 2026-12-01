"use client";

import { startTransition, useActionState, useState } from "react";
import { createManualLeadAction, type AdminFormState } from "@/actions/admin";
import { CHANNELS, ILLER, MANUAL_CHANNELS, type CategoryKey } from "@/lib/catalog";
import { CheckboxLine, ChoiceCards, FieldErrorsContext, FormSection, SelectField, TextArea, TextField } from "@/components/forms/fields";
import { OtomasyonFields, ProductFields, RafFields } from "@/components/forms/category-fields";
import { btnPrimary } from "./ui";

/** Telefon, WhatsApp veya tanıdık üzerinden gelen talebi panele elle kaydetme formu. */
export function ManualLeadForm() {
  const [state, action, pending] = useActionState<AdminFormState, FormData>(createManualLeadAction, {});
  const [category, setCategory] = useState<CategoryKey>("raf");

  return (
    <FieldErrorsContext value={state.fieldErrors ?? {}}>
      <form
        action={action}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          startTransition(() => action(fd));
        }}
        noValidate
        className="space-y-8"
      >
        <FormSection step={1} title="Talep nereden geldi?">
          <ChoiceCards
            name="category"
            label="Kategori"
            defaultValue="raf"
            onValueChange={(v) => setCategory(v as CategoryKey)}
            options={[
              { value: "raf", label: "Depo rafı" },
              { value: "otomasyon", label: "Otomasyon & elektrik" },
              { value: "urun", label: "Ürün talebi" },
            ]}
          />
          <SelectField name="channel" label="Kanal" options={MANUAL_CHANNELS.map((c) => ({ value: c, label: CHANNELS[c] }))} placeholder="Seçin" />
        </FormSection>

        {category === "raf" ? (
          <RafFields key="raf" startStep={2} />
        ) : category === "otomasyon" ? (
          <OtomasyonFields key="otomasyon" startStep={2} />
        ) : (
          <ProductFields key="urun" startStep={2} />
        )}

        <FormSection step={4} title="Müşteri bilgileri">
          <TextArea name="description" label="Görüşme notu / açıklama" optional placeholder="Müşterinin anlattıkları, keşif tarihi, özel istekler…" maxLength={3000} />
          <TextField name="name" label="Ad soyad" />
          <TextField name="company" label="Firma adı" optional />
          <TextField name="phone" label="Telefon" type="tel" inputMode="tel" placeholder="0532 123 45 67" />
          <TextField name="email" label="E-posta" optional type="email" />
          <SelectField name="city" label="İl" options={ILLER} placeholder="İl seçin" />
          <TextField name="district" label="İlçe / OSB" optional />
          <CheckboxLine name="consent">
            Müşteriden, bilgilerinin teklif almak için en fazla 3 firmayla paylaşılmasına <strong>izin aldım</strong>.
          </CheckboxLine>
          <TextField name="consentNote" label="İzin notu" optional full placeholder="Ör. Telefonda sözlü onay verdi, 30.11 14:20" maxLength={300} />
        </FormSection>

        {state.error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700">
            {state.error}
          </div>
        )}
        <button disabled={pending} className={`${btnPrimary} w-full py-3 text-base`}>
          {pending ? "Kaydediliyor…" : "Talebi kaydet"}
        </button>
      </form>
    </FieldErrorsContext>
  );
}
