import { PublicShell } from "@/components/site-chrome";
import { operator, site } from "@/config/site";
import { pageAlternates, type Lang } from "@/i18n";

// NOT: Bu metin bir taslaktır. Yayına almadan önce bir hukukçuya kontrol ettirin ve
// şirket bilgilerinizi (NEXT_PUBLIC_COMPANY_LEGAL_NAME / NEXT_PUBLIC_COMPANY_ADDRESS) doldurun.

export function PrivacyView({ lang }: { lang: Lang }) {
  return (
    <PublicShell lang={lang} alternates={pageAlternates("kvkk")}>
      {lang === "en" ? <PrivacyEn /> : <PrivacyTr />}
    </PublicShell>
  );
}

function PrivacyTr() {
  return (
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Kişisel Verilerin Korunması Aydınlatma Metni</h1>
      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink-900 [&_li]:ml-5 [&_li]:list-disc">
        <p>
          Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca, {site.name} ({site.url})
          üzerinden talep veya başvuru oluşturan kişilerin kişisel verilerinin işlenmesine ilişkin olarak veri sorumlusu sıfatıyla{" "}
          <strong>{operator.name}</strong> (&ldquo;Şirket&rdquo;) tarafından hazırlanmıştır.
        </p>

        <h2>1. İşlenen kişisel veriler</h2>
        <ul>
          <li>Kimlik: ad, soyad</li>
          <li>İletişim: telefon numarası, e-posta adresi, il / ilçe</li>
          <li>Müşteri işlem: firma adı, talep ve proje detayları, yüklediğiniz fotoğraf, plan ve dosyalar</li>
          <li>İşlem güvenliği: IP adresi, tarayıcı bilgisi, form gönderim zamanı</li>
          <li>Pazarlama: siteye geliş kaynağınız (ör. reklam kampanyası bilgisi) ve onay vermeniz hâlinde çerez verileri</li>
        </ul>

        <h2>2. İşleme amaçları</h2>
        <ul>
          <li>Talebinizi almak, değerlendirmek ve gerektiğinde sizinle iletişime geçmek</li>
          <li>
            E-posta adresinizi verdiyseniz talebinizin hangi firmalara iletildiğini bildirmek ve yaklaşık bir hafta sonra sonucunu sormak
            (hizmet kalitesini ölçmek ve müşterisini aramayan firmaları tespit etmek için)
          </li>
          <li>Talebinizi, teklif verebilecek uygun tedarikçi firmalarla (en fazla {site.maxSuppliersPerLead} firma) paylaşmak</li>
          <li>Tedarikçi başvurularını değerlendirmek</li>
          <li>Hizmet kalitesini ölçmek, reklam ve kampanyalarımızın etkinliğini analiz etmek</li>
          <li>Sahte ve dolandırıcılık amaçlı talepleri tespit etmek ve önlemek</li>
          <li>Bilgi güvenliğini sağlamak, kötüye kullanımı önlemek ve yasal yükümlülükleri yerine getirmek</li>
        </ul>

        <h2>3. Hukuki sebepler</h2>
        <p>
          Kişisel verileriniz; talebinizin tedarikçi firmalarla paylaşılması bakımından KVKK m.5/1 uyarınca <strong>açık rızanıza</strong>{" "}
          dayanılarak; diğer işlemler bakımından KVKK m.5/2 kapsamında bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması,
          hukuki yükümlülüğün yerine getirilmesi ve temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatlerimiz
          hukuki sebeplerine dayanılarak işlenir. Analiz ve reklam çerezleri yalnızca onay vermeniz hâlinde kullanılır.
        </p>

        <h2>4. Aktarım</h2>
        <p>
          Kişisel verileriniz, talebinize teklif verebilecek yurt içindeki tedarikçi firmalara (en fazla {site.maxSuppliersPerLead}{" "}
          firma), sitenin barındırma, e-posta ve bildirim hizmetlerini sağlayan iş ortaklarımıza ve talep hâlinde yetkili kamu
          kurumlarına, yukarıdaki amaçlarla sınırlı olarak aktarılabilir.
        </p>
        <p>
          Sahte ve kapsam dışı talepleri ayıklamak için talebinizin içeriği (ihtiyaç bilgileri, açıklama, firma adı ve il), adınız,
          telefonunuz ve e-posta adresiniz <strong>hariç</strong> olmak üzere, yapay zekâ hizmet sağlayıcımız Anthropic PBC&apos;ye (ABD)
          iletilerek otomatik ön kontrolden geçirilebilir. Bu aktarım KVKK m.9 kapsamındaki güvencelerle yapılır; Anthropic bu verileri
          yalnızca hizmeti sunmak için işler.
        </p>

        <h2>5. Toplama yöntemi</h2>
        <p>Kişisel verileriniz, sitemizdeki formlar, çerezler ve sizinle yapılan telefon / e-posta görüşmeleri aracılığıyla elektronik ortamda toplanır.</p>

        <h2>6. Haklarınız</h2>
        <p>KVKK m.11 uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi nedeniyle aleyhinize bir sonuç doğmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.</p>
        <p>
          Başvurularınızı <a className="font-semibold text-ink-900 underline" href={`mailto:${site.email}`}>{site.email}</a> adresine
          veya {operator.address} adresine yazılı olarak iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
        </p>
        <p>Açık rızanızı dilediğiniz zaman geri alabilirsiniz; geri alma, öncesinde yapılan işlemleri etkilemez.</p>
      </div>
    </article>
  );
}

function PrivacyEn() {
  return (
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Privacy Notice on the Protection of Personal Data (KVKK)</h1>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink-900 [&_li]:ml-5 [&_li]:list-disc">
          <p className="rounded-xl bg-slate-100 p-4 text-sm">
            This is an English translation provided for information. In case of any discrepancy, the{" "}
            <a className="font-semibold underline" href="/kvkk">Turkish version</a> prevails.
          </p>
          <p>
            This notice has been prepared by <strong>{operator.name}</strong> (the &ldquo;Company&rdquo;), as data controller, under the
            Turkish Personal Data Protection Law No. 6698 (&ldquo;KVKK&rdquo;), regarding the processing of personal data of people who submit
            requests or applications through {site.name} ({site.url}).
          </p>

          <h2>1. Personal data processed</h2>
          <ul>
            <li>Identity: first name, last name</li>
            <li>Contact: phone number, email address, province / district</li>
            <li>Customer transaction: company name, request and project details, photos, plans and files you upload</li>
            <li>Transaction security: IP address, browser information, form submission time</li>
            <li>Marketing: how you arrived at the site (e.g. ad campaign information) and, if you consent, cookie data</li>
          </ul>

          <h2>2. Purposes of processing</h2>
          <ul>
            <li>Receiving and assessing your request and contacting you where necessary</li>
            <li>
              If you gave your email address, telling you which suppliers received your request and asking about the outcome about a week
              later (to measure service quality and identify suppliers that do not contact their customers)
            </li>
            <li>Sharing your request with suitable suppliers who may provide a quote (up to {site.maxSuppliersPerLead} suppliers)</li>
            <li>Assessing supplier applications</li>
            <li>Measuring service quality and analysing the effectiveness of our ads and campaigns</li>
            <li>Detecting and preventing fake and fraudulent requests</li>
            <li>Ensuring information security, preventing misuse and fulfilling legal obligations</li>
          </ul>

          <h2>3. Legal grounds</h2>
          <p>
            Your personal data is processed on the basis of your <strong>explicit consent</strong> under Article 5/1 of the KVKK for sharing
            your request with suppliers; and, for other processing, under Article 5/2 of the KVKK on the grounds that it is directly related
            to the establishment or performance of a contract, necessary for compliance with a legal obligation, or necessary for our
            legitimate interests, provided that it does not harm your fundamental rights and freedoms. Analytics and advertising cookies are
            used only with your consent.
          </p>

          <h2>4. Transfers</h2>
          <p>
            Your personal data may be transferred, limited to the purposes above, to suppliers in Türkiye that may quote for your request
            (up to {site.maxSuppliersPerLead} suppliers), to our business partners providing hosting, email and notification services for the
            site, and to authorised public authorities upon request.
          </p>
          <p>
            To filter out fake and out-of-scope requests, the content of your request (your requirements, description, company name and
            province), <strong>excluding</strong> your name, phone number and email address, may be sent to our AI service provider
            Anthropic PBC (USA) for an automated pre-check. This transfer is made with the safeguards required by Article 9 of the KVKK;
            Anthropic processes this data only to provide the service.
          </p>

          <h2>5. Method of collection</h2>
          <p>Your personal data is collected electronically through the forms on our site, cookies, and phone or email conversations with you.</p>

          <h2>6. Your rights</h2>
          <p>
            Under Article 11 of the KVKK, you have the right to learn whether your personal data is processed; to request information if it
            has been processed; to learn the purpose of processing and whether it is used for that purpose; to know the third parties to
            whom it is transferred; to request correction if it is incomplete or inaccurate; to request its deletion or destruction under
            Article 7 of the KVKK; to request that these actions be notified to third parties to whom it was transferred; to object to a result
            against you arising from analysis exclusively by automated systems; and to claim compensation if you suffer damage due to unlawful
            processing.
          </p>
          <p>
            You can send your requests in writing to <a className="font-semibold text-ink-900 underline" href={`mailto:${site.email}`}>{site.email}</a>{" "}
            or to {operator.address}. Your request will be concluded free of charge within 30 days at the latest.
          </p>
          <p>You can withdraw your explicit consent at any time; withdrawal does not affect processing carried out before it.</p>
        </div>
      </article>
  );
}
