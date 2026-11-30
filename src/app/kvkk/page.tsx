import type { Metadata } from "next";
import { PublicShell } from "@/components/site-chrome";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  alternates: { canonical: "/kvkk" },
};

// NOT: Bu metin bir taslaktır. Yayına almadan önce bir hukukçuya kontrol ettirin ve
// şirket bilgilerinizi (NEXT_PUBLIC_COMPANY_LEGAL_NAME / NEXT_PUBLIC_COMPANY_ADDRESS) doldurun.

export default function KvkkPage() {
  return (
    <PublicShell>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Kişisel Verilerin Korunması Aydınlatma Metni</h1>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-900 [&_li]:ml-5 [&_li]:list-disc">
          <p>
            Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca, {site.name} ({site.url})
            üzerinden talep veya başvuru oluşturan kişilerin kişisel verilerinin işlenmesine ilişkin olarak veri sorumlusu sıfatıyla{" "}
            <strong>{site.legalName}</strong> (&ldquo;Şirket&rdquo;) tarafından hazırlanmıştır.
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
            <li>Talebinizi almak, değerlendirmek ve ihtiyacınızı netleştirmek için sizinle iletişime geçmek</li>
            <li>Talebinizi, teklif verebilecek uygun tedarikçi firmalarla (en fazla {site.maxSuppliersPerLead} firma) paylaşmak</li>
            <li>Tedarikçi başvurularını değerlendirmek</li>
            <li>Hizmet kalitesini ölçmek, reklam ve kampanyalarımızın etkinliğini analiz etmek</li>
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

          <h2>5. Toplama yöntemi</h2>
          <p>Kişisel verileriniz, sitemizdeki formlar, çerezler ve sizinle yapılan telefon / e-posta görüşmeleri aracılığıyla elektronik ortamda toplanır.</p>

          <h2>6. Haklarınız</h2>
          <p>KVKK m.11 uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz edilmesi nedeniyle aleyhinize bir sonuç doğmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.</p>
          <p>
            Başvurularınızı <a className="font-semibold text-slate-900 underline" href={`mailto:${site.email}`}>{site.email}</a> adresine
            veya {site.address} adresine yazılı olarak iletebilirsiniz. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
          </p>
          <p>Açık rızanızı dilediğiniz zaman geri alabilirsiniz; geri alma, öncesinde yapılan işlemleri etkilemez.</p>
        </div>
      </article>
    </PublicShell>
  );
}
