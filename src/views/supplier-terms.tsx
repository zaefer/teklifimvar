import Link from "next/link";
import { PublicShell } from "@/components/site-chrome";
import { operator, site } from "@/config/site";
import { formatDay } from "@/lib/format";
import { pageAlternates, pagePath, type Lang } from "@/i18n";

// NOT: Bu metin bir taslaktır. Yayına almadan önce bir hukukçuya kontrol ettirin.
// Metni değiştirdiğinizde src/config/site.ts içindeki supplierTermsVersion değerini güncelleyin.

const prose =
  "mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink-900 [&_li]:ml-5 [&_li]:list-disc";

export function SupplierTermsView({ lang }: { lang: Lang }) {
  return (
    <PublicShell lang={lang} alternates={pageAlternates("supplierTerms")}>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">{lang === "en" ? <En /> : <Tr />}</article>
    </PublicShell>
  );
}

function Tr() {
  const N = site.name;
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Tedarikçi Koşulları</h1>
      <p className="mt-2 text-sm text-slate-500">Sürüm: {formatDay(site.supplierTermsVersion)}</p>
      <div className={prose}>
        <p>
          Bu koşullar, {N} ({site.url}) platformuna anlaşmalı tedarikçi olarak başvuran ve talep iletilen firmalar (&ldquo;Firma&rdquo;) için
          geçerlidir. Platformun işletmecisi {operator.name}&rsquo;dır (&ldquo;{N}&rdquo;). Ücret, süre ve diğer ticari şartlar taraflar arasında
          ayrıca yapılacak sözleşmeyle belirlenir; bu koşullarla çelişki hâlinde imzalı sözleşme esas alınır.
        </p>

        <h2>1. Doğru bilgi ve belge</h2>
        <ul>
          <li>Firma, başvuruda verdiği unvan, vergi ve iletişim bilgilerinin ve yüklediği belgelerin doğru ve güncel olduğunu beyan eder.</li>
          <li>Başvuruyu yapan kişi, Firma&rsquo;yı temsile yetkili olduğunu beyan eder.</li>
          <li>
            Bilgilerde değişiklik olursa (unvan, adres, vergi bilgisi, yetkili kişi) Firma bunu en geç 7 gün içinde {N}&rsquo;a bildirir.
          </li>
          <li>
            Yanlış veya sahte bilgi ya da belge tespit edilmesi hâlinde başvuru reddedilir, iş ilişkisi derhal sona erdirilir ve {N}{" "}
            yasal yollara başvurma hakkını saklı tutar.
          </li>
        </ul>

        <h2>2. Yasal faaliyet</h2>
        <p>
          Firma, faaliyetini mevzuata uygun olarak, gerekli izin ve kayıtlarla yürütür; vergi mükellefidir ve müşterilerine yasal belge (fatura
          vb.) düzenler.
        </p>

        <h2>3. Müşteriye karşı sorumluluk</h2>
        <ul>
          <li>
            Teklif, fiyat, ürün, keşif, statik hesap, montaj, teslim, garanti ve ödeme konularında müşteriye karşı yalnızca Firma sorumludur.
            {" "}{N} müşteri ile Firma arasındaki sözleşmenin tarafı değildir.
          </li>
          <li>
            Firma, ön ödeme veya kapora taleplerini yalnızca yazılı teklif ya da sözleşmeye dayanarak ve <strong>Firma&rsquo;nın kendi adına kayıtlı
            ticari banka hesabı</strong> üzerinden yapar; şahsi hesaplara veya üçüncü kişilere ödeme istemez.
          </li>
          <li>Firma, verdiği teklif ve taahhütlere uyar; müşteriyi yanıltıcı beyanlarda bulunmaz.</li>
        </ul>

        <h2>4. Müşteri verilerinin korunması</h2>
        <ul>
          <li>Firma, kendisine iletilen müşteri bilgilerini yalnızca ilgili talebe teklif vermek ve bu işi yürütmek amacıyla kullanır.</li>
          <li>Bu bilgileri üçüncü kişilerle paylaşmaz, satmaz, pazarlama listelerine eklemez ve talepten bağımsız ticari ileti göndermez.</li>
          <li>Müşteri veya {N} talep ettiğinde ilgili bilgileri siler.</li>
          <li>Firma, bu bilgiler bakımından 6698 sayılı KVKK kapsamındaki yükümlülüklerini kendi veri sorumluluğu çerçevesinde yerine getirir.</li>
        </ul>

        <h2>5. Ücretler ve geçersiz talepler</h2>
        <p>
          Aylık üyelik ve talep başı ücretler imzalanacak sözleşmede belirlenir. Firma, iletilen bir talebin geçersiz olduğunu (yanlış numara,
          sahte talep vb.) en geç 3 iş günü içinde bildirir; geçersizliği doğrulanan talepler ücretlendirilmez.
        </p>

        <h2>6. Şikâyetler, askıya alma ve fesih</h2>
        <p>
          {N}, müşteri şikâyetlerini değerlendirir. Dolandırıcılık şüphesi, tekrarlanan şikâyet, yanlış bilgi veya bu koşullara aykırılık
          hâlinde talep iletimini durdurabilir, üyeliği askıya alabilir veya sona erdirebilir ve gerektiğinde yetkili makamlara bilgi verebilir.
        </p>

        <h2>7. Tazmin</h2>
        <p>
          Firma; kendi eylem ve ihmallerinden, verdiği yanlış bilgilerden veya müşteriyle arasındaki ilişkiden doğan taleplerde {N}&rsquo;ı sorumlu
          tutmamayı ve bu nedenle {N}&rsquo;ın uğrayacağı zararları karşılamayı kabul eder.
        </p>

        <h2>8. Elektronik onay ve kayıtlar</h2>
        <p>
          Başvuru formundaki onaylar; onay tarihi ve saati, IP adresi, tarayıcı bilgisi ve bu koşulların sürümüyle birlikte kayıt altına alınır.
          Taraflar, bu elektronik kayıtların uyuşmazlıklarda delil olarak kullanılabileceğini kabul eder.
        </p>

        <h2>9. Uygulanacak hukuk ve yetki</h2>
        <p>Bu koşullara Türk hukuku uygulanır. Uyuşmazlıklarda İstanbul mahkemeleri ve icra daireleri yetkilidir.</p>

        <p>
          İlgili metinler:{" "}
          <Link className="font-semibold text-ink-900 underline" href={pagePath("tr", "terms")}>
            Kullanım Koşulları
          </Link>{" "}
          ·{" "}
          <Link className="font-semibold text-ink-900 underline" href={pagePath("tr", "kvkk")}>
            KVKK Aydınlatma Metni
          </Link>
        </p>
      </div>
    </>
  );
}

function En() {
  const N = site.name;
  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">Supplier Terms</h1>
      <p className="mt-2 text-sm text-slate-500">Version: {formatDay(site.supplierTermsVersion)}</p>
      <div className={prose}>
        <p className="rounded-xl bg-slate-100 p-4 text-sm">
          This is an English translation provided for information. In case of any discrepancy, the{" "}
          <a className="font-semibold underline" href={pagePath("tr", "supplierTerms")}>
            Turkish version
          </a>{" "}
          prevails.
        </p>
        <p>
          These terms apply to companies (the &ldquo;Supplier&rdquo;) that apply to become partner suppliers of the {N} platform ({site.url}) and
          to which requests are forwarded. The platform is operated by {operator.name} (&ldquo;{N}&rdquo;). Fees, duration and other commercial
          terms are set out in a separate agreement between the parties; in case of conflict, the signed agreement prevails.
        </p>

        <h2>1. Accurate information and documents</h2>
        <ul>
          <li>The Supplier declares that the company name, tax and contact details provided and the documents uploaded are accurate and up to date.</li>
          <li>The person submitting the application declares that they are authorised to represent the Supplier.</li>
          <li>The Supplier notifies {N} of any changes (company name, address, tax details, authorised person) within 7 days.</li>
          <li>
            If false or forged information or documents are found, the application is rejected, the relationship is terminated immediately and
            {" "}{N} reserves the right to take legal action.
          </li>
        </ul>

        <h2>2. Lawful activity</h2>
        <p>
          The Supplier conducts its business in compliance with the law and with the necessary permits and registrations, is a registered
          taxpayer and issues legal documents (invoices, etc.) to its customers.
        </p>

        <h2>3. Responsibility towards customers</h2>
        <ul>
          <li>
            The Supplier alone is responsible to the customer for quotes, prices, products, site surveys, structural calculations, installation,
            delivery, warranty and payment. {N} is not a party to the contract between the customer and the Supplier.
          </li>
          <li>
            The Supplier requests advance payments or deposits only on the basis of a written quote or contract and only to a{" "}
            <strong>business bank account registered in the Supplier&rsquo;s own name</strong>; it never asks for payment to personal accounts or third
            parties.
          </li>
          <li>The Supplier honours its quotes and commitments and does not make misleading statements to customers.</li>
        </ul>

        <h2>4. Protection of customer data</h2>
        <ul>
          <li>The Supplier uses customer details forwarded to it only to quote for and carry out the relevant request.</li>
          <li>It does not share or sell this data, add it to marketing lists, or send unrelated commercial messages.</li>
          <li>It deletes the data upon request by the customer or {N}.</li>
          <li>The Supplier fulfils its obligations under the Turkish Personal Data Protection Law No. 6698 (KVKK) as an independent data controller.</li>
        </ul>

        <h2>5. Fees and invalid requests</h2>
        <p>
          Monthly membership and per-request fees are set out in the agreement to be signed. The Supplier reports an invalid request (wrong number,
          fake request, etc.) within 3 business days; requests confirmed as invalid are not charged.
        </p>

        <h2>6. Complaints, suspension and termination</h2>
        <p>
          {N} reviews customer complaints. In case of suspected fraud, repeated complaints, false information or breach of these terms, it may
          stop forwarding requests, suspend or terminate the membership and, where necessary, inform the competent authorities.
        </p>

        <h2>7. Indemnity</h2>
        <p>
          The Supplier agrees not to hold {N} liable for claims arising from its own acts and omissions, from false information it has provided or
          from its relationship with the customer, and to compensate any damage {N} suffers as a result.
        </p>

        <h2>8. Electronic confirmation and records</h2>
        <p>
          Confirmations in the application form are recorded together with the date and time, IP address, browser information and the version of
          these terms. The parties accept that these electronic records may be used as evidence in disputes.
        </p>

        <h2>9. Governing law and jurisdiction</h2>
        <p>These terms are governed by Turkish law. Istanbul courts and enforcement offices have jurisdiction over disputes.</p>

        <p>
          Related documents:{" "}
          <Link className="font-semibold text-ink-900 underline" href={pagePath("en", "terms")}>
            Terms of Use
          </Link>{" "}
          ·{" "}
          <Link className="font-semibold text-ink-900 underline" href={pagePath("en", "kvkk")}>
            Privacy Notice
          </Link>
        </p>
      </div>
    </>
  );
}
