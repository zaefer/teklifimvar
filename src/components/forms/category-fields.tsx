"use client";

import {
  BUTCE_SECENEKLERI, FORKLIFT_TIPLERI, KULLANIM_SECENEKLERI, MARKALAR, PRODUCT_OPTIONS, MONTAJ_SECENEKLERI, MUADIL_SECENEKLERI,
  OTOMASYON_TALEP_TURLERI, PALET_TIPLERI, RAF_TIPLERI, TESLIM_SECENEKLERI, ZAMAN_SECENEKLERI, localize,
} from "@/lib/catalog";
import { ACCEPT_ATTR } from "@/lib/upload-rules";
import { useDict, useLang } from "@/i18n/client";
import { ChoiceCards, CheckboxLine, FileField, FormSection, MoreDetails, SelectField, TextArea, TextField } from "./fields";
import { LeadForm } from "./lead-form";

export function RafForm({ defaultRafTipi }: { defaultRafTipi?: string } = {}) {
  const t = useDict().form.raf;
  return (
    <LeadForm category="raf" contactStep={3} descriptionLabel={t.descLabel} descriptionPlaceholder={t.descPh}>
      <RafFields defaultRafTipi={defaultRafTipi} />
    </LeadForm>
  );
}

/** Depo rafı talebine özel alanlar (sitede ve panelde ortak). */
export function RafFields({ startStep = 1, defaultRafTipi }: { startStep?: number; defaultRafTipi?: string }) {
  const lang = useLang();
  const d = useDict().form;
  const t = d.raf;
  const L = (o: Parameters<typeof localize>[0]) => localize(o, lang);
  return (
    <>
      <FormSection step={startStep} title={t.s1}>
        <ChoiceCards name="rafTipi" label={t.rafTipi} options={L(RAF_TIPLERI)} defaultValue={defaultRafTipi} />
        <SelectField name="timeline" label={t.timeline} options={L(ZAMAN_SECENEKLERI)} placeholder={d.select} />
        <SelectField name="budget" label={t.budget} options={L(BUTCE_SECENEKLERI)} optional />
      </FormSection>

      <FormSection step={startStep + 1} title={t.s2} hint={t.s2Hint}>
        <FileField name="dosyalar" label={t.files} accept={ACCEPT_ATTR} help={t.filesHelp} />
        <MoreDetails
          label={t.more}
          names={["depoEn", "depoBoy", "tavan", "kapasite", "paletTipi", "paletAgirligi", "forklift", "montaj", "ikinciEl"]}
        >
          <TextField name="depoEn" label={t.depoEn} optional inputMode="decimal" suffix="m" placeholder={`${t.ex} 20`} />
          <TextField name="depoBoy" label={t.depoBoy} optional inputMode="decimal" suffix="m" placeholder={`${t.ex} 40`} />
          <TextField name="tavan" label={t.tavan} optional inputMode="decimal" suffix="m" placeholder={`${t.ex} 9`} />
          <TextField name="kapasite" label={t.kapasite} optional placeholder={t.kapasitePh} />
          <SelectField name="paletTipi" label={t.paletTipi} options={L(PALET_TIPLERI)} optional placeholder={d.select} />
          <TextField name="paletAgirligi" label={t.paletAgirligi} optional inputMode="numeric" suffix="kg" placeholder={`${t.ex} 1000`} />
          <SelectField name="forklift" label={t.forklift} options={L(FORKLIFT_TIPLERI)} optional placeholder={d.select} />
          <SelectField name="montaj" label={t.montaj} options={L(MONTAJ_SECENEKLERI)} optional placeholder={d.select} />
          <CheckboxLine name="ikinciEl" value="evet">
            {t.ikinciEl}
          </CheckboxLine>
        </MoreDetails>
      </FormSection>
    </>
  );
}

export function OtomasyonForm({ defaultTalepTuru }: { defaultTalepTuru?: string } = {}) {
  const t = useDict().form.oto;
  return (
    <LeadForm category="otomasyon" contactStep={3} descriptionLabel={t.descLabel} descriptionPlaceholder={t.descPh}>
      <OtomasyonFields defaultTalepTuru={defaultTalepTuru} />
    </LeadForm>
  );
}

/** Otomasyon / elektrik talebine özel alanlar (sitede ve panelde ortak). */
export function OtomasyonFields({ startStep = 1, defaultTalepTuru }: { startStep?: number; defaultTalepTuru?: string }) {
  const lang = useLang();
  const d = useDict().form;
  const t = d.oto;
  const L = (o: Parameters<typeof localize>[0]) => localize(o, lang);
  return (
    <>
      <FormSection step={startStep} title={t.s1}>
        <ChoiceCards name="talepTuru" label={t.talepTuru} options={L(OTOMASYON_TALEP_TURLERI)} defaultValue={defaultTalepTuru} />
        <SelectField name="teslim" label={t.teslim} options={L(TESLIM_SECENEKLERI)} placeholder={d.select} />
        <MoreDetails label={t.more} names={["markalar", "muadil"]}>
          <ChoiceCards name="markalar" label={t.markalar} type="checkbox" options={L(MARKALAR)} optional columns={3} help={d.multiHelp} />
          <SelectField name="muadil" label={t.muadil} options={L(MUADIL_SECENEKLERI)} optional placeholder={d.select} />
        </MoreDetails>
      </FormSection>

      <FormSection step={startStep + 1} title={t.s2} hint={t.s2Hint}>
        <TextArea name="urunListesi" label={t.urunListesi} optional rows={6} maxLength={8000} placeholder={t.urunListesiPh} className="font-mono" />
        <FileField name="dosyalar" label={t.files} accept={ACCEPT_ATTR} help={t.filesHelp} />
      </FormSection>
    </>
  );
}

/** Ürün teklif talebi formu (Ürünler vitrini; yalnızca Türkçe). */
export function ProductForm({ defaultProduct }: { defaultProduct?: string } = {}) {
  return (
    <LeadForm
      category="urun"
      contactStep={2}
      companyOptional
      descriptionLabel="Eklemek istedikleriniz"
      descriptionPlaceholder="Ör. Kafemiz için 5 adet istiyoruz, logolu stencil kart mümkün mü?"
    >
      <ProductFields defaultProduct={defaultProduct} />
    </LeadForm>
  );
}

/** Ürün talebine özel alanlar (sitede ve panelde ortak). */
export function ProductFields({ startStep = 1, defaultProduct }: { startStep?: number; defaultProduct?: string }) {
  const lang = useLang();
  const d = useDict().form;
  return (
    <FormSection step={startStep} title="Ürün ve adet" hint="Toplu alımlarda adet arttıkça birim fiyat genellikle düşer.">
      <SelectField name="urun" label="Ürün" options={PRODUCT_OPTIONS} placeholder={d.select} defaultValue={defaultProduct} />
      <TextField name="adet" label="Adet" inputMode="numeric" maxLength={6} placeholder="Ör. 10" />
      <ChoiceCards name="kullanim" label="Kimin için?" options={localize(KULLANIM_SECENEKLERI, lang)} />
    </FormSection>
  );
}
