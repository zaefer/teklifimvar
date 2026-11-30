import Link from "next/link";
import { PublicShell } from "@/components/site-chrome";
import { operator, site } from "@/config/site";
import { pageAlternates, pagePath, type Lang } from "@/i18n";

// NOT: Bu metin bir taslaktır. Yayına almadan önce bir hukukçuya kontrol ettirin.

const prose =
  "mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink-900 [&_li]:ml-5 [&_li]:list-disc";

export function TermsView({ lang }: { lang: Lang }) {
  return (
    <PublicShell lang={lang} alternates={pageAlternates("terms")}>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">{lang === "en" ? <TermsEn /> : <TermsTr />}</article>
    </PublicShell>
  );
}

function Contact({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <ul>
      <li>
        {en ? "Operator" : "İşletmeci"}: {operator.name}
      </li>
      <li>
        {en ? "Address" : "Adres"}: {operator.address}
      </li>
      {site.phone && (
        <li>
          {en ? "Phone" : "Telefon"}: {site.phone}
        </li>
      )}
      <li>
        {en ? "Email" : "E-posta"}:{" "}
        <a className="font-semibold text-ink-900 underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </li>
      {site.taxNo && (
        <li>
          {en ? "Tax ID" : "Vergi No"}: {site.taxNo}
          {site.taxOffice ? ` (${site.taxOffice}${en ? " Tax Office" : " V.D."})` : ""}
        </li>
      )}
      {site.mersis && <li>MERSİS No: {site.mersis}</li>}
    </ul>
  );
}

function TermsTr() {
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Kullanım Koşulları</h1>
      <div className={prose}>
        <p>
          Bu koşullar, {site.name} ({site.url}) internet sitesinin ve sitede sunulan teklif toplama hizmetinin kullanımını düzenler.
          Siteyi kullanarak veya talep formu göndererek bu koşulları kabul etmiş olursunuz.
        </p>

        <h2>1. Hizmetin niteliği</h2>
        <ul>
          <li>
            {site.name}, işletmelerin depo rafı, endüstriyel otomasyon ve elektrik ihtiyaçlarını alan ve bu talepleri uygun tedarikçi
            firmalarla eşleştiren bir <strong>teklif toplama ve eşleştirme hizmetidir</strong>.
          </li>
          <li>
            {site.name}; ürün satıcısı, üretici, montajcı veya yüklenici değildir. Teklifler doğrudan tedarikçi firmalar tarafından verilir.
          </li>
          <li>
            Bir teklifi kabul etmeniz hâlinde sözleşme <strong>sizinle ilgili tedarikçi firma arasında</strong> kurulur. {site.name} bu
            sözleşmenin tarafı değildir.
          </li>
        </ul>

        <h2>2. Ücret</h2>
        <p>
          Talep oluşturmak ve teklif almak talep sahipleri için ücretsizdir ve hiçbir teklifi kabul etme yükümlülüğü doğurmaz. Hizmet,
          anlaşmalı tedarikçi firmalar tarafından finanse edilir.
        </p>

        <h2>3. Sorumluluğun sınırları</h2>
        <ul>
          <li>
            Tekliflerin içeriği, fiyatı, ürün ve hizmetlerin kalitesi, keşif, statik hesap, montaj, teslim, garanti ve ödeme koşulları
            ilgili tedarikçi firmanın sorumluluğundadır.
          </li>
          <li>
            {site.name}, çalıştığı firmaları seçerken makul özen gösterir; ancak firmaların performansını, teklif gelip gelmeyeceğini veya
            teklif sayısını garanti etmez.
          </li>
          <li>
            Bir firmayla sözleşme yapmadan önce teklifin kapsamını, referansları, garanti şartlarını ve gerekli teknik belgeleri (ör. statik
            hesap, test raporları) kontrol etmeniz önerilir.
          </li>
          <li>Kanunen sınırlandırılamayan hâller (kast ve ağır ihmal dâhil) saklıdır.</li>
        </ul>

        <h2>4. Kullanıcının yükümlülükleri</h2>
        <ul>
          <li>Formda doğru ve güncel bilgi vermek,</li>
          <li>Başka bir kişi veya işletme adına, yetkisi olmadan talep oluşturmamak,</li>
          <li>Yüklediği dosyalar üzerinde gerekli haklara sahip olmak ve hukuka aykırı içerik yüklememek,</li>
          <li>Siteyi kötüye kullanmamak (sahte talep, otomatik gönderim, güvenliği bozucu girişimler vb.),</li>
          <li>Yalnızca gerçek bir satın alma ihtiyacı için talep oluşturmak; tedarikçilere karşı ödeme ve teslim konularında dürüst davranmak.</li>
        </ul>

        <h2>4a. Onay kayıtları ve sahte talepler</h2>
        <ul>
          <li>
            Talep formundaki beyan ve onaylarınız; tarih, saat, IP adresi, tarayıcı bilgisi ve bu koşulların sürümüyle birlikte kayıt altına
            alınır ve uyuşmazlıklarda delil olarak kullanılabilir.
          </li>
          <li>Talepler tedarikçilere iletilmeden önce telefonla doğrulanabilir; doğrulanamayan talepler iletilmez.</li>
          <li>
            Sahte, yanıltıcı veya dolandırıcılık amaçlı talep tespit edildiğinde talep paylaşılmaz; {site.name} ve tedarikçilerin uğradığı zararlar
            için yasal yollara başvurulabilir ve gerektiğinde yetkili makamlara bilgi verilebilir.
          </li>
        </ul>

        <h2>5. Kişisel veriler</h2>
        <p>
          Kişisel verileriniz{" "}
          <Link className="font-semibold text-ink-900 underline" href={pagePath("tr", "kvkk")}>
            KVKK Aydınlatma Metni
          </Link>{" "}
          kapsamında işlenir. Talebiniz yalnızca açık rızanızla ve en fazla {site.maxSuppliersPerLead} tedarikçi firmayla paylaşılır.
        </p>

        <h2>6. Fikri mülkiyet</h2>
        <p>
          Sitedeki metin, tasarım, logo ve diğer içerikler {operator.name} adına korunmaktadır; izinsiz kopyalanamaz ve çoğaltılamaz.
        </p>

        <h2>7. Değişiklikler</h2>
        <p>Bu koşullar gerektiğinde güncellenebilir. Güncel metin her zaman bu sayfada yayımlanır.</p>

        <h2>8. Uygulanacak hukuk ve yetki</h2>
        <p>
          Bu koşullara Türk hukuku uygulanır. Uyuşmazlıklarda İstanbul mahkemeleri ve icra daireleri yetkilidir; tüketici işlemlerinde
          tüketici hakem heyetlerinin ve tüketici mahkemelerinin yetkisi saklıdır.
        </p>

        <h2>9. İletişim</h2>
        <Contact lang="tr" />
      </div>
    </>
  );
}

function TermsEn() {
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Terms of Use</h1>
      <div className={prose}>
        <p className="rounded-xl bg-slate-100 p-4 text-sm">
          This is an English translation provided for information. In case of any discrepancy, the{" "}
          <a className="font-semibold underline" href={pagePath("tr", "terms")}>
            Turkish version
          </a>{" "}
          prevails.
        </p>
        <p>
          These terms govern the use of the {site.name} website ({site.url}) and the quote-matching service offered on it. By using the
          site or submitting a request form, you accept these terms.
        </p>

        <h2>1. Nature of the service</h2>
        <ul>
          <li>
            {site.name} is a <strong>quote collection and matching service</strong> that receives businesses&apos; requirements for warehouse
            racking, industrial automation and electrical products and matches them with suitable suppliers.
          </li>
          <li>{site.name} is not a seller, manufacturer, installer or contractor. Quotes are provided directly by suppliers.</li>
          <li>
            If you accept a quote, the contract is concluded <strong>between you and the relevant supplier</strong>. {site.name} is not a
            party to that contract.
          </li>
        </ul>

        <h2>2. Fees</h2>
        <p>
          Submitting a request and receiving quotes is free for requesters and creates no obligation to accept any quote. The service is
          funded by our partner suppliers.
        </p>

        <h2>3. Limitation of responsibility</h2>
        <ul>
          <li>
            The content and price of quotes, the quality of products and services, site surveys, structural calculations, installation,
            delivery, warranty and payment terms are the responsibility of the relevant supplier.
          </li>
          <li>
            {site.name} takes reasonable care in selecting the suppliers it works with, but does not guarantee their performance, that
            quotes will be received, or the number of quotes.
          </li>
          <li>
            Before contracting with a supplier, we recommend checking the scope of the quote, references, warranty terms and the necessary
            technical documents (e.g. structural calculations, test reports).
          </li>
          <li>Liability that cannot be limited by law (including intent and gross negligence) is reserved.</li>
        </ul>

        <h2>4. User obligations</h2>
        <ul>
          <li>Provide accurate and up-to-date information in the form,</li>
          <li>Not submit requests on behalf of another person or business without authorisation,</li>
          <li>Hold the necessary rights to uploaded files and not upload unlawful content,</li>
          <li>Not misuse the site (fake requests, automated submissions, attempts to compromise security, etc.),</li>
          <li>Submit requests only for a genuine purchasing need and act honestly towards suppliers regarding payment and delivery.</li>
        </ul>

        <h2>4a. Confirmation records and fake requests</h2>
        <ul>
          <li>
            Your declarations and confirmations in the request form are recorded with the date, time, IP address, browser information and the
            version of these terms, and may be used as evidence in disputes.
          </li>
          <li>Requests may be verified by phone before being forwarded to suppliers; requests that cannot be verified are not forwarded.</li>
          <li>
            If a fake, misleading or fraudulent request is detected, it is not shared; legal action may be taken for damages suffered by {site.name}{" "}
            and suppliers, and the competent authorities may be informed where necessary.
          </li>
        </ul>

        <h2>5. Personal data</h2>
        <p>
          Your personal data is processed in accordance with the{" "}
          <Link className="font-semibold text-ink-900 underline" href={pagePath("en", "kvkk")}>
            Privacy Notice (KVKK)
          </Link>
          . Your request is shared only with your explicit consent and with at most {site.maxSuppliersPerLead} suppliers.
        </p>

        <h2>6. Intellectual property</h2>
        <p>Texts, design, logos and other content on the site are protected on behalf of {operator.name} and may not be copied without permission.</p>

        <h2>7. Changes</h2>
        <p>These terms may be updated when necessary. The current version is always published on this page.</p>

        <h2>8. Governing law and jurisdiction</h2>
        <p>
          These terms are governed by Turkish law. Istanbul courts and enforcement offices have jurisdiction over disputes; the jurisdiction
          of consumer arbitration committees and consumer courts in consumer transactions is reserved.
        </p>

        <h2>9. Contact</h2>
        <Contact lang="en" />
      </div>
    </>
  );
}
