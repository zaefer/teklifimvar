import {
  BUTCE_SECENEKLERI, FORKLIFT_TIPLERI, MARKALAR, MONTAJ_SECENEKLERI, MUADIL_SECENEKLERI,
  OTOMASYON_TALEP_TURLERI, PALET_TIPLERI, RAF_TIPLERI, TESLIM_SECENEKLERI, ZAMAN_SECENEKLERI,
} from "@/lib/catalog";
import { ACCEPT_ATTR } from "@/lib/upload-rules";
import { ChoiceCards, CheckboxLine, FileField, FormSection, SelectField, TextArea, TextField } from "./fields";
import { LeadForm } from "./lead-form";

export function RafForm({ defaultRafTipi }: { defaultRafTipi?: string } = {}) {
  return (
    <LeadForm
      category="raf"
      contactStep={3}
      descriptionLabel="Eklemek istedikleriniz"
      descriptionPlaceholder="Ör. Depoda 2 ayrı bölüm var, yükleme rampası tarafına raf istemiyoruz…"
    >
      <RafFields defaultRafTipi={defaultRafTipi} />
    </LeadForm>
  );
}

/** Depo rafı talebine özel alanlar (sitede ve panelde ortak). */
export function RafFields({ startStep = 1, defaultRafTipi }: { startStep?: number; defaultRafTipi?: string }) {
  return (
    <>
      <FormSection step={startStep} title="Ne tür bir raf istiyorsunuz?">
        <ChoiceCards name="rafTipi" label="Raf tipi" options={RAF_TIPLERI} defaultValue={defaultRafTipi} />
        <SelectField name="timeline" label="Ne zaman ihtiyacınız var?" options={ZAMAN_SECENEKLERI} placeholder="Seçin" />
        <SelectField name="budget" label="Tahmini bütçe" options={BUTCE_SECENEKLERI} optional />
      </FormSection>

      <FormSection
        step={startStep + 1}
        title="Depo bilgileri"
        hint="Bilmediğiniz alanları boş bırakabilirsiniz; fotoğraf veya plan yüklemeniz yeterli."
      >
        <TextField name="depoEn" label="Depo eni" optional inputMode="decimal" suffix="m" placeholder="Ör. 20" />
        <TextField name="depoBoy" label="Depo boyu" optional inputMode="decimal" suffix="m" placeholder="Ör. 40" />
        <TextField name="tavan" label="Tavan yüksekliği" optional inputMode="decimal" suffix="m" placeholder="Ör. 9" />
        <TextField name="kapasite" label="Hedef palet / göz sayısı" optional placeholder="Ör. 600 palet" />
        <SelectField name="paletTipi" label="Palet tipi" options={PALET_TIPLERI} optional placeholder="Seçin" />
        <TextField name="paletAgirligi" label="Palet başına ağırlık" optional inputMode="numeric" suffix="kg" placeholder="Ör. 1000" />
        <SelectField name="forklift" label="Kullandığınız istif ekipmanı" options={FORKLIFT_TIPLERI} optional placeholder="Seçin" />
        <SelectField name="montaj" label="Montaj" options={MONTAJ_SECENEKLERI} optional placeholder="Seçin" />
        <CheckboxLine name="ikinciEl" value="evet">
          İkinci el raf tekliflerini de değerlendirebilirim
        </CheckboxLine>
        <FileField name="dosyalar" label="Depo fotoğrafı, yerleşim planı veya teknik çizim" accept={ACCEPT_ATTR} help="Fotoğraf, PDF, DWG/DXF, Excel · en fazla 5 dosya, her biri 10 MB" />
      </FormSection>
    </>
  );
}

export function OtomasyonForm({ defaultTalepTuru }: { defaultTalepTuru?: string } = {}) {
  return (
    <LeadForm
      category="otomasyon"
      contactStep={3}
      descriptionLabel="Proje / ihtiyaç açıklaması"
      descriptionPlaceholder="Ör. Mevcut hattımıza 2 adet sürücü ve PLC genişletme modülü eklenecek, devreye alma da gerekli…"
    >
      <OtomasyonFields defaultTalepTuru={defaultTalepTuru} />
    </LeadForm>
  );
}

/** Otomasyon / elektrik talebine özel alanlar (sitede ve panelde ortak). */
export function OtomasyonFields({ startStep = 1, defaultTalepTuru }: { startStep?: number; defaultTalepTuru?: string }) {
  return (
    <>
      <FormSection step={startStep} title="Ne için teklif istiyorsunuz?">
        <ChoiceCards name="talepTuru" label="Talep türü" options={OTOMASYON_TALEP_TURLERI} defaultValue={defaultTalepTuru} />
        <ChoiceCards name="markalar" label="Marka tercihi" type="checkbox" options={MARKALAR} optional columns={3} help="Birden fazla seçebilirsiniz." />
        <SelectField name="muadil" label="Muadil ürün" options={MUADIL_SECENEKLERI} optional placeholder="Seçin" />
        <SelectField name="teslim" label="Teslim beklentisi" options={TESLIM_SECENEKLERI} placeholder="Seçin" />
      </FormSection>

      <FormSection step={startStep + 1} title="Ürün listesi" hint="Listeyi buraya yazabilir veya Excel / PDF olarak yükleyebilirsiniz.">
        <TextArea
          name="urunListesi"
          label="Ürün kodu ve adet"
          optional
          rows={6}
          maxLength={8000}
          placeholder={"Her satıra bir ürün yazın, ör.\nLC1D18M7 kontaktör - 10 adet\nATV320U22N4B sürücü - 2 adet"}
          className="font-mono"
        />
        <FileField name="dosyalar" label="Malzeme listesi, proje veya fotoğraf" accept={ACCEPT_ATTR} help="Excel, PDF, fotoğraf, DWG · en fazla 5 dosya, her biri 10 MB" />
      </FormSection>
    </>
  );
}
