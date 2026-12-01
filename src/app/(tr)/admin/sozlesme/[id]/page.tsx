import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LogoMark, Wordmark } from "@/components/site-chrome";
import { PrintButton } from "@/components/admin/print-button";
import { requireAdmin } from "@/lib/auth";
import { CATEGORIES } from "@/lib/catalog";
import { formatDay, formatMoney, formatPhone } from "@/lib/format";
import { getSupplier } from "@/lib/leads";
import { billing, site } from "@/config/site";
import { pricing } from "@/config/pricing";

export const metadata: Metadata = { title: "Anlaşma", robots: { index: false } };

const blank = "……………………………";

function Party({ title, rows }: { title: string; rows: [string, string | null | undefined][] }) {
  return (
    <div>
      <p className="font-bold">{title}</p>
      <dl className="mt-1 space-y-0.5">
        {rows.map(([k, v]) => (
          <div key={k} className="flex gap-2">
            <dt className="w-28 shrink-0 text-slate-500">{k}</dt>
            <dd>{v || blank}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Firmaya özel doldurulmuş, yazdırılabilir iş birliği anlaşması taslağı. */
export default async function AgreementPage({ params }: PageProps<"/admin/sozlesme/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  const s = Number.isInteger(id) ? await getSupplier(id) : null;
  if (!s) notFound();
  const b = billing();
  const cats = s.categories.length ? s.categories : (Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]);
  const supplierName = s.legal_name || s.name;

  return (
    <main className="min-h-screen bg-slate-100 py-8 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-4 flex max-w-[210mm] items-start justify-between gap-4 px-4">
        <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
          Bu bir taslaktır. İmzalamadan önce bir avukata veya mali müşavire gösterin. Noktalı alanları elle doldurabilir, firmanın
          bilgilerini panelde (Firmalar → firma → Fatura ve anlaşma bilgileri) tamamlayıp yeniden yazdırabilirsiniz.
        </p>
        <PrintButton />
      </div>
      <article className="mx-auto max-w-[210mm] bg-white p-10 text-[12.5px] leading-relaxed text-ink-950 shadow-lg print:max-w-none print:p-0 print:shadow-none">
        <header className="flex items-center justify-between border-b-2 border-ink-900 pb-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-9" />
            <p className="text-lg font-extrabold tracking-tight">
              <Wordmark />
            </p>
          </div>
          <p className="text-right text-xs text-slate-500">
            Tarih: {s.agreement_date ? formatDay(s.agreement_date) : blank}
          </p>
        </header>

        <h1 className="mt-6 text-center text-base font-extrabold tracking-wide uppercase">Talep İletimi ve İş Birliği Sözleşmesi</h1>

        <section className="mt-6 grid grid-cols-2 gap-8">
          <Party
            title="1. Hizmet Sağlayıcı"
            rows={[
              ["Unvan", site.legalName],
              ["Adres", site.address],
              ["Vergi D. / No", [b.taxOffice, b.taxNo].filter(Boolean).join(" / ")],
              ["Telefon", site.phone],
              ["E-posta", site.email],
            ]}
          />
          <Party
            title="2. Tedarikçi"
            rows={[
              ["Unvan", supplierName],
              ["Adres", s.billing_address],
              ["Vergi D. / No", [s.tax_office, s.tax_no].filter(Boolean).join(" / ")],
              ["Yetkili", s.contact_name],
              ["Telefon", s.phone ? formatPhone(s.phone) : null],
              ["E-posta", s.email],
            ]}
          />
        </section>

        <ol className="mt-6 list-none space-y-3 [&>li>h2]:font-bold">
          <li>
            <h2>Madde 1 – Konu</h2>
            <p>
              Hizmet Sağlayıcı&apos;nın {site.url.replace(/^https?:\/\//, "")} ({site.name}) üzerinden ve diğer kanallardan topladığı,
              Tedarikçi&apos;nin faaliyet alanına giren ({cats.map((k) => CATEGORIES[k].label).join(", ")}) teklif taleplerinin
              Tedarikçi&apos;ye iletilmesi ve bunun karşılığında ödenecek ücretlerin belirlenmesidir.
            </p>
          </li>
          <li>
            <h2>Madde 2 – Tanımlar</h2>
            <p>
              <strong>Talep:</strong> Bir işletme veya kişinin iletişim ve ihtiyaç bilgileriyle birlikte bıraktığı teklif isteğidir.{" "}
              <strong>Geçersiz talep:</strong> Sahte, ulaşılamayan (en az iki farklı günde arandığı hâlde), kategori dışı veya mükerrer
              talep. <strong>Büyük proje:</strong> Depo rafında mezanin, 1.000 ve üzeri palet/göz, 3.000 m² ve üzeri depo veya 500.000 TL
              ve üzeri bütçe; otomasyonda proje veya pano imalatı talebi.
            </p>
          </li>
          <li>
            <h2>Madde 3 – Hizmet Sağlayıcı&apos;nın yükümlülükleri</h2>
            <p>
              Talepleri iletmeden önce otomatik ve gerektiğinde elle kontrol eder, açıkça sahte görünen talepleri iletmez. Bir talebi en
              fazla {site.maxSuppliersPerLead} firmaya iletir. Her ay iletilen talepleri gösteren bir ekstre düzenler. Hizmet Sağlayıcı
              belirli bir talep sayısı veya satış garantisi vermez.
            </p>
          </li>
          <li>
            <h2>Madde 4 – Tedarikçi&apos;nin yükümlülükleri</h2>
            <p>
              Kendisine iletilen müşteriyle en geç {pricing.callWithinHours} saat içinde iletişime geçer ve {site.name} aracılığıyla
              ulaştığını belirtir. Müşteriye açık ve dürüst teklif verir; sunduğu ürün ve hizmetin, montajın, garantinin ve yasal
              yükümlülüklerin tüm sorumluluğu kendisine aittir. Müşteri bilgilerini yalnızca ilgili talebe teklif vermek için kullanır,
              üçüncü kişilere aktarmaz, toplu pazarlama amacıyla kullanmaz ve 6698 sayılı KVKK&apos;ya uygun işler. {site.name} adını ve
              markasını izinsiz kullanmaz. Kendisine iletilen müşteriyi, talep ücretinden kaçınmak amacıyla pazar yerleri, sosyal medya
              veya başka satış kanallarına yönlendirmez.
            </p>
          </li>
          <li>
            <h2>Madde 5 – Ücretler</h2>
            <table className="mt-2 w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 text-xs text-slate-500">
                  <th className="py-1">Kategori</th>
                  <th className="py-1 text-right">Talep başı ücret</th>
                  <th className="py-1 text-right">Büyük proje ücreti</th>
                </tr>
              </thead>
              <tbody>
                {cats.map((k) => (
                  <tr key={k} className="border-b border-slate-100">
                    <td className="py-1">{CATEGORIES[k].label}</td>
                    <td className="py-1 text-right tabular-nums">{s.prices[k] ? formatMoney(s.prices[k]!) : blank}</td>
                    <td className="py-1 text-right tabular-nums">
                      {s.prices_big[k] ? formatMoney(s.prices_big[k]!) : s.prices[k] ? "Normal ücret" : blank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2">
              Aylık üyelik ücreti: <strong>{s.monthly_fee > 0 ? formatMoney(s.monthly_fee) : "yoktur"}</strong>
              {s.monthly_fee > 0 && s.fee_waive_if_no_leads ? " (talep iletilmeyen ay alınmaz)" : ""}. Ücretlere KDV dahil değildir.
              Ücretsiz deneme: ilk {blank} talep. Talep ücreti, iletilen talebin satışı hangi kanaldan (telefon, mağaza, pazar yeri vb.)
              tamamlanırsa tamamlansın uygulanır. Ücretler, taraflar yazılı olarak anlaşmadıkça değiştirilemez.
            </p>
          </li>
          <li>
            <h2>Madde 6 – Geçersiz talep bildirimi</h2>
            <p>
              Tedarikçi, geçersiz olduğunu düşündüğü talebi iletim tarihinden itibaren {pricing.disputeDays} iş günü içinde e-posta veya
              WhatsApp ile gerekçesiyle bildirir. Hizmet Sağlayıcı&apos;nın kontrolü sonucunda geçersiz sayılan talepler ücretlendirilmez.
              Süresi içinde bildirilmeyen talepler geçerli sayılır.
            </p>
          </li>
          <li>
            <h2>Madde 7 – Faturalama ve ödeme</h2>
            <p>
              Ücretler aylık olarak ekstreyle birlikte faturalandırılır ve fatura tarihinden itibaren {s.payment_days} gün içinde
              {b.iban ? ` ${b.iban} IBAN numaralı hesaba` : " Hizmet Sağlayıcı'nın bildirdiği hesaba"} ödenir. Ödemede gecikme
              hâlinde Hizmet Sağlayıcı, ödeme yapılana kadar talep iletimini durdurabilir.
            </p>
          </li>
          <li>
            <h2>Madde 8 – Kalite</h2>
            <p>
              Hizmet Sağlayıcı, müşterilerden geri bildirim alarak hizmet kalitesini izler. Müşterilerin aranmadığının veya kötü hizmet
              aldığının tekrarlanması hâlinde talep iletimi askıya alınabilir.
            </p>
          </li>
          <li>
            <h2>Madde 9 – Gizlilik</h2>
            <p>Taraflar, bu sözleşme kapsamında öğrendikleri ticari bilgileri ve müşteri bilgilerini gizli tutar.</p>
          </li>
          <li>
            <h2>Madde 10 – Süre ve fesih</h2>
            <p>
              Sözleşme imza tarihinde yürürlüğe girer ve belirsiz sürelidir. Taraflardan her biri {pricing.noticeDays} gün önceden
              yazılı bildirimle sözleşmeyi feshedebilir. Fesih tarihine kadar iletilen taleplerin ücretleri ödenir.
            </p>
          </li>
          <li>
            <h2>Madde 11 – Uyuşmazlık</h2>
            <p>Bu sözleşmeden doğan uyuşmazlıklarda Hizmet Sağlayıcı&apos;nın yerleşim yeri mahkemeleri ve icra daireleri yetkilidir.</p>
          </li>
        </ol>

        <p className="mt-5">İşbu sözleşme 11 maddeden ibaret olup iki nüsha olarak düzenlenmiş ve taraflarca imzalanmıştır.</p>

        <section className="mt-12 grid grid-cols-2 gap-8 text-center">
          {[site.legalName || "Hizmet Sağlayıcı", supplierName].map((n) => (
            <div key={n}>
              <p className="font-bold">{n}</p>
              <p className="mt-14 border-t border-slate-400 pt-1 text-xs text-slate-500">Kaşe / İmza</p>
            </div>
          ))}
        </section>
      </article>
    </main>
  );
}
