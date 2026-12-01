# Sana Teklifim Var

Depo rafı ve otomasyon/elektrik için **talep toplama ve talep satış** sitesi (sanateklifimvar.com).

- **Müşteri tarafı:** Ana sayfa, `/depo-rafi` ve `/otomasyon` talep formları (dosya yükleme dahil), `/firma-ol` tedarikçi başvurusu, KVKK metni.
- **Yönetim paneli (`/admin`):** Gelen talepler, durum takibi, notlar, telefon/WhatsApp'tan gelen talepleri **elle ekleme**, talebi anlaşmalı firmaya iletme ve ücretini yazma, **aylık ekstre** (KDV'li toplam, yazdırılabilir/PDF), fatura durumu takibi (Faturalanacak → Faturalandı → Ödendi, geçersiz talep = ücretsiz), talep kaynağı (hangi reklamdan geldiği).
- **Bildirim:** Yeni talep gelince Telegram ve/veya e-posta.
- **Reklam ölçümü:** Google Ads dönüşümü ve GA4 (çerez onayı alınırsa), utm/gclid kaydı.

## Gereksinim

Node.js **22.13 veya üzeri** (veritabanı için Node'un yerleşik SQLite modülü kullanılır; ek kurulum gerekmez).

## Yerelde çalıştırma

```bash
npm install
cp .env.example .env.local   # ADMIN_PASSWORD ve SESSION_SECRET'ı doldurun
npm run dev                  # http://localhost:3000  ·  panel: /admin
```

Veriler `./data` klasöründe tutulur (SQLite veritabanı + yüklenen dosyalar).

## Hostinger'a kurulum (Node.js Web App)

Node.js desteği **Business Web Hosting** ve **Cloud** paketlerinde var (Premium/Single paketlerde yok).

1. **Kalıcı veri klasörü (`DATA_DIR`).** Hostinger her yeniden yüklemede uygulama klasörünü yeniler; veritabanı orada kalırsa
   talepler silinir. En kolay yol: ilk deploy'dan sonra `/admin`'e girin; `DATA_DIR` ayarlı değilse en üstteki kırmızı uyarı
   **yapıştırmanız gereken tam yolu** (ör. `/home/u123456789/teklifimvar-data`) ve bir **Kopyala** düğmesi gösterir. Bu yolu
   `DATA_DIR` ortam değişkenine yapıştırıp yeniden deploy edin; klasör kendiliğinden oluşturulur ve uyarı kaybolur.
2. hPanel → **Websites → Add website → Node.js Web App → Import Git repository**, GitHub'ı yetkilendirin ve `zaefer/teklifimvar` deposunu, `main` dalını seçin.
3. **Build ayarları:** Framework `Next.js`, Node sürümü **22.x veya 24.x**, build komutu `npm run build`, çıktı klasörü `.next` (varsayılan).
   Build komutu mutlaka `npm run build` olsun (`next build` değil): bu komut Webpack ile derler. Turbopack, Hostinger'ın build sunucularında
   CSS'i işlerken "node process exited before we could connect to it" hatasıyla çöküyor; Webpack'te bu sorun yok.
4. **Environment variables** bölümüne en az şunları girin:
   - `ADMIN_PASSWORD` · güçlü bir şifre
   - `SESSION_SECRET` · 64 karakterlik rastgele metin
   - `DATA_DIR` · 1. adımdaki tam yol, ör. `/home/u123456789/teklifimvar-data`
   - `NEXT_PUBLIC_SITE_URL=https://sanateklifimvar.com`, `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_COMPANY_LEGAL_NAME`, `NEXT_PUBLIC_COMPANY_ADDRESS`
   - İsteğe bağlı: Telegram ve SMTP ayarları (bkz. `.env.example`)
   - Hostinger boş değer kabul etmez: kullanmadığınız değişkenleri silin ya da değerine `.` (nokta) yazın; nokta "boş" sayılır.
5. **Deploy** edin, ardından `sanateklifimvar.com` alan adını siteye bağlayın ve ücretsiz SSL'i açın.
6. **Kontrol:** Siteden test talebi gönderin → `/admin`'de görün → hPanel'den **yeniden deploy** edin → talep hâlâ duruyorsa `DATA_DIR` doğru ayarlanmıştır. Test talebini panelden silin.

`NEXT_PUBLIC_*` değerlerini değiştirdiğinizde yeniden deploy gerekir (bu değerler derleme sırasında sayfalara yazılır).
`main` dalına yapılan her güncelleme Hostinger'da otomatik olarak yeniden yayınlanır.

## Diğer sunucular

Uygulama tek bir Node.js sunucusudur ve kalıcı bir klasöre ihtiyaç duyar (`DATA_DIR`).

**Docker ile (her VPS'te çalışır):**

```bash
docker build -t teklifimvar \
  --build-arg NEXT_PUBLIC_SITE_URL=https://sanateklifimvar.com \
  --build-arg NEXT_PUBLIC_WHATSAPP=905xxxxxxxxx \
  --build-arg NEXT_PUBLIC_COMPANY_LEGAL_NAME="Şirket Unvanı" \
  --build-arg NEXT_PUBLIC_COMPANY_ADDRESS="Adres" .
docker run -d --name teklifimvar -p 3000:3000 \
  -v /srv/teklifimvar-data:/data \
  -e ADMIN_PASSWORD=... -e SESSION_SECRET=... \
  --restart unless-stopped teklifimvar
```

Önüne HTTPS için Caddy veya Nginx koyun. `NEXT_PUBLIC_*` değerleri **derleme sırasında** okunur; değiştirince imajı yeniden derleyin.

**Railway / Render gibi platformlar:** Depoyu bağlayın, Dockerfile otomatik algılanır. `/data` yoluna kalıcı bir disk (volume) ekleyin ve ortam değişkenlerini girin.

> KVKK notu: Sunucu yurt dışındaysa kişisel veriler yurt dışına aktarılmış olur (KVKK m.9). Bu konuyu aydınlatma metniyle birlikte hukukçunuza danışın.

## "Çok yakında" ekranı

Site şu an varsayılan olarak **"Çok yakında sizlerle"** ekranını gösterir: ziyaretçiler hangi adrese girerse girsin bu ekranı görür
(WhatsApp, e-posta, telefon ve künye bilgileriyle). Arama motorlarına kapalıdır (`noindex`), önbelleğe alınmaz.

- **Siz panele giriş yaptıysanız** (`/admin`) gerçek siteyi görürsünüz; canlı adreste formları ve sayfaları test edebilirsiniz.
- **Siteyi açmak için:** Hostinger'da `COMING_SOON=0` ortam değişkenini ekleyin ve yeniden deploy edin.
- Tekrar kapatmak için `COMING_SOON=1`. Değişken yoksa varsayılan `src/config/launch.ts` içindeki `DEFAULT_COMING_SOON` değeridir.

## Yayına almadan önce kontrol listesi

- [ ] `ADMIN_PASSWORD` (güçlü) ve `SESSION_SECRET` (`openssl rand -hex 32`)
- [ ] Künye: şirket unvanı, adres, telefon, vergi no/dairesi, varsa MERSİS (`NEXT_PUBLIC_COMPANY_*`, `NEXT_PUBLIC_CONTACT_PHONE`)
- [ ] Kullanım koşullarını (`src/views/terms.tsx`) ve Tedarikçi Koşulları'nı (`src/views/supplier-terms.tsx`) bir hukukçuya kontrol ettirin
- [ ] KVKK aydınlatma metnini (`src/app/kvkk/page.tsx`) bir hukukçuya kontrol ettirin
- [ ] WhatsApp numarası ve iletişim e-postası
- [ ] Telegram bildirimi: `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`
- [ ] Google Ads dönüşümü: `NEXT_PUBLIC_GADS_ID` + `NEXT_PUBLIC_GADS_CONVERSION_LABEL` (teşekkür sayfasında tetiklenir)
- [ ] `DATA_DIR` klasörünün düzenli yedeği

## Aylık faturalama akışı

1. Talep gelir (site formu ya da **Talepler → Elle talep ekle**); Telegram'a bildirim düşer. **Güvenlik kontrolü** kartına bir bakın.
2. Talep sayfasında anlaşmalı firmayı seçip **Firmaya iletildi olarak kaydet**; ücret firmanın kategori fiyatından otomatik gelir.
3. Ay sonunda **Firmalar → firma → Aylık ekstre**: ayı seçin, toplamı (KDV dahil) görün, **Yazdır / PDF** ile ekstreyi alın.
4. Faturayı kestikten sonra fatura numarasını girip **Faturalandı olarak işaretle**; ödeme gelince **Bu ayın tamamını ödendi yap**.
5. Firma bir talebe itiraz ederse (yanlış numara vb.) o iletimin durumunu **Ücretsiz / geçersiz** yapın; toplamdan düşer.

**Aylık üyelik:** Her firmaya ayrı bir aylık üyelik ücreti girilebilir (yeni firmada varsayılan 1.000 TL, KDV hariç; 0 = üyelik yok).
Üyelik, anlaşma tarihinin ayından itibaren her ayın ekstresine otomatik eklenir ve fatura/ödeme işaretlemelerine dahildir.
"Talep iletilmeyen ay üyelik ücreti alınmaz" seçiliyse, o ay firmaya hiç talep gitmediğinde üyelik ücretlendirilmez.

Ekstrede sizin fatura bilgileriniz için `NEXT_PUBLIC_COMPANY_LEGAL_NAME`, `NEXT_PUBLIC_COMPANY_ADDRESS`, `BILLING_TAX_OFFICE`, `BILLING_TAX_NO`, `BILLING_IBAN` değerlerini girin.

## Telegram bildirimi kurulumu

1. Telegram'da **@BotFather**'a `/newbot` yazın, bir ad verin; size bir **token** verir → `TELEGRAM_BOT_TOKEN`.
2. Oluşan bota bir mesaj atın.
3. Tarayıcıda `https://api.telegram.org/bot<TOKEN>/getUpdates` adresini açın; `"chat":{"id": ...}` değeri → `TELEGRAM_CHAT_ID`.

## Talep akışı ve sahte talep koruması

**Müşteriyi biz aramıyoruz.** Talep gelir → en geç 24 saat içinde uygun (en fazla 3) firmaya iletilir → firmalar müşteriyle
doğrudan iletişime geçer. Sitedeki tüm metinler (ana sayfa, form, teşekkür sayfası, SSS, KVKK, koşullar) bu akışa göre yazılıdır.

İş yükünü düşük tutarken sahte talepleri ayıklamak için:
- Formda **firma adı zorunlu**; müşteri **beyan kutusunu** (Kullanım Koşulları + bilgilerin doğru, ihtiyacın gerçek olduğu) ve
  **KVKK açık rıza** kutusunu işaretlemeden gönderemez. Beyan zamanı, koşul sürümü (`site.termsVersion`), IP ve tarayıcı bilgisi
  arka planda delil olarak kaydedilir (formda ayrıca yazılmaz; KVKK metninde belirtilir).
- Panelde her talebin **Güvenlik kontrolü** kartı otomatik uyarılar gösterir. **Kırmızı uyarılar:** aynı telefonun başka isimle talep
  bırakması, aynı numaradan daha önce "geçersiz" sayılmış talep, aynı IP'den ±24 saatte 3+ talep. Diğerleri (ücretsiz e-posta,
  e-posta yok, aynı IP'den 1-2 talep — mobil hatlarda normal, yurt dışı numara) yalnızca bilgi notudur.
- **Kırmızı uyarı yoksa** talep tek tıkla firmaya iletilir. **Varsa** "Uyarıları gördüm" kutusu işaretlenmeden iletilemez.
- Firmaya giden tam metnin sonunda "müşteriyle en kısa sürede iletişime geçin ve Sana Teklifim Var aracılığıyla ulaştığınızı belirtin"
  notu bulunur (müşteri aramayı tanısın).
- Firma sahte / ulaşılamayan talebe itiraz ederse o iletimi **Ücretsiz / geçersiz** yapın (ücret ekstreden düşer); talebi
  **Geçersiz / spam** yapın, aynı numaradan gelecek yeni talepler kırmızı uyarıyla işaretlenir.
- Kullanım Koşulları'nı değiştirirseniz `src/config/site.ts` içindeki `termsVersion` değerini güncelleyin.

## Yapay zekâ ön kontrolü ve otomatik iletim

İş yükünü en aza indirmek için: talep gelir → **yapay zekâ (Claude)** içeriğe bakıp **uygun / incelenmeli / şüpheli** der →
"uygun" ve kural tabanlı kontrollerde kırmızı uyarı yoksa talep, **otomatik iletim seçili firmalara e-postayla** gider ve ücret
ekstreye yazılır. Diğer talepler panelde bekler; Telegram/e-posta bildiriminde nedeni yazar. Müşteri bu sırada teşekkür sayfasını
görmüştür (kontrol arka planda yapılır).

**Kurulum**
1. [console.anthropic.com](https://console.anthropic.com) → API Keys → anahtar oluşturun, hesaba bakiye yükleyin.
   Hostinger'a `ANTHROPIC_API_KEY` olarak girin. Talep başına maliyet yaklaşık 1-2 ABD sentidir (model: `claude-opus-5-5`,
   `src/lib/ai-review.ts`).
2. E-posta gönderimi için SMTP ayarlarını girin (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`; Hostinger e-postası:
   `smtp.hostinger.com`, `465`).
3. `AUTO_FORWARD=1` yapın ve yeniden deploy edin.
4. Panel → **Firmalar** → firmayı açın → e-posta adresini girip **"Uygun talepleri otomatik e-postayla gönder"** kutusunu işaretleyin.
   Bir talep en fazla 3 firmaya gider; birden çok uygun firma varsa o ay en az talep almış olanlar önce seçilir.
5. Panelin **Özet** sayfasındaki "Otomasyon" satırında üç ayarın da "açık" olduğunu görün.

**Güvenlik**
- Yapay zekâya müşterinin **adı, telefonu ve e-postası gönderilmez**; yalnızca talep içeriği, firma adı, il ve e-postanın türü
  (kurumsal / ücretsiz / yok) gider. Ad ve telefon kural tabanlı kontrol edilir ("test", "deneme", örnek numara vb. → kırmızı uyarı).
- Müşterinin yazdığı metin yapay zekâya veri olarak verilir; içine "onayla" gibi talimat yazılırsa uygulanmaz, şüphe nedeni sayılır.
- Yapay zekâ yanıt veremezse (hata, ret) talep otomatik iletilmez, elle kontrole kalır.
- Talep sayfasındaki **"Tekrar kontrol ettir"** ile yapay zekâya yeniden baktırabilirsiniz. Geçici olarak kapatmak için `AI_REVIEW=0`.
- KVKK: Aydınlatma Metni'nde yapay zekâ ön kontrolü ve ABD'ye aktarım belirtilmiştir. Yurt dışı aktarım için Anthropic'in veri
  işleme sözleşmesini ve KVKK standart sözleşme bildirim yükümlülüğünü mali müşavirinize / avukatınıza danışın.

## Satış ve gelir araçları

**Firmaları kazanmak**
- **Firma sunum sayfası:** `/firma-sunumu`. Menüde ve site haritasında yok, Google'a kapalı; "Çok yakında" modunda da açılır.
  Firmalara bağlantı olarak gönderin. Panelde firmanın sayfasındaki **"Sunum mesajını kopyala"** düğmesi, bağlantıyı içeren hazır
  WhatsApp mesajını kopyalar.
- **Paketler ve fiyatlar:** `src/config/pricing.ts` (sunum sayfası ve anlaşma buradan okur; `showPrices: false` ile fiyatlar gizlenir).
- **Anlaşma:** Firmanın sayfasında **"Anlaşmayı yazdır"** → firmanın unvanı, ücretleri ve üyeliğiyle doldurulmuş, 11 maddelik
  iş birliği sözleşmesi taslağı. İmzalatmadan önce bir avukata gösterin.

**Talep başına daha fazla gelir**
- **Büyük proje ücreti:** Firma formunda her kategori için "Büyük proje" ücreti girilebilir. Büyük proje: raf için mezanin, 1.000+
  palet/göz, 3.000 m²+ depo veya 500.000 TL+ bütçe; otomasyon için proje veya pano imalatı (`isBigProject`, `src/lib/leads.ts`).
  Talep sayfasında "Büyük proje" etiketi görünür; otomatik ve elle iletimde doğru ücret kendiliğinden gelir.

**Firmaları tutmak (değeri kanıtlamak)**
- Talep iletilince müşteriye **"Talebiniz şu firmalara iletildi"** e-postası gider (otomatik iletimde kendiliğinden; elle iletimde
  talep sayfasındaki düğmeyle). Müşteri arayan firmayı tanır.
- İletimden **7 gün sonra** müşteriye **"Teklif aldınız mı?"** e-postası gider (sunucu saatte bir kontrol eder,
  `src/lib/scheduler.ts`). Müşteri tek bağlantıyla cevap verir: işi verdim / teklif aldım / kimse aramadı / vazgeçtim.
  "İşi verdim" talebi **İş kapandı**, "vazgeçtim" **Sonuçsuz** yapar; her cevap size bildirim olarak gelir.
- Firmanın sayfasında **müşteri geri bildirimi** özeti (iletilen, teklif alan, işi bu firmaya veren, aranmayan) ve aylık ekstrede
  **"Bu ay size ilettiğimiz talepler"** kutusu. Aranmayan müşteriler çoğalırsa firmayı uyarın / otomatik iletimini kapatın.
- Müşteri e-postaları için SMTP ayarları gerekir; e-posta bırakmayan müşterilere gitmez.

**Koruma**
- Özet sayfasında **"Veritabanı yedeğini indir"**: talepler, firmalar, ücretler ve faturaların tutarlı bir kopyası
  (yüklenen dosyalar hariç). Ayda en az bir kez indirip saklayın.

**Güven sayfaları:** `/hakkimizda` ve `/iletisim` (İngilizcesi `/en/about`, `/en/contact`); şirket bilgileri ortam
değişkenlerinden gelir. Kurucu hikâyesi/fotoğrafı eklemek isterseniz `src/views/about.tsx`.

## Ürünler (vitrin ve teklif)

`/urunler` ve 9 ürün sayfası (`/urunler/<slug>`), şimdilik yalnızca Türkçe. Liste üç grupta gösterilir: **Oto bakım ve aksesuar**
(oto kurulama bezi, katlanabilir güneşlik, şemsiye güneşlik, ragle, çok amaçlı spatula), **Gurme ve bar** (viski tütsü seti, tütsü
talaşı, viski soğutma taşı) ve **Kahve ve sunum** (LatteCam). Satın alma bağlantısı yoktur: müşteri ürün sayfasındaki **teklif
formunu** doldurur (ürün, adet, işletme/bireysel; firma adı isteğe bağlı). Talep panelde **"Ürün talebi"** kategorisinde görünür ve
diğer talepler gibi kontrol edilip satıcıya iletilir; satıcı müşteriyi arayıp fiyat verir. Fiyat teklifi, satış, ödeme, kargo, iade
ve fatura satıcıya aittir; sayfada bu durum yazar.

**Müşterinin sizi atlamasına karşı (tam engel mümkün değildir, amaç işi zorlaştırmak):**

- Sitede satıcının **adı, markası, web sitesi, telefonu ve e-postası gösterilmez**; sayfada yalnızca "anlaşmalı tedarikçimiz" yazar.
  Bu bilgiler `src/lib/products.ts` içinde yalnızca sunucu tarafında (otomatik iletim ve panel) kullanılır.
- Satıcının adı müşteriye ancak talep iletildikten sonra e-postayla bildirilir (müşteri arayan firmayı tanısın diye); **telefon
  verilmez**. Müşteri aranmazsa size döner.
- Firma sözleşmesi (Panel → Firmalar → firma → Anlaşmayı yazdır): firma, iletilen müşteriyi ücretten kaçmak için pazar yeri veya
  başka kanala yönlendirmez; talep ücreti satış hangi kanaldan tamamlanırsa tamamlansın uygulanır.
- Kalan açık: bazı ambalaj fotoğraflarında marka görünür; isteyen müşteri markayı arayıp bulabilir. En güçlü önlem, satıcıyla
  **"Sana Teklifim Var'a özel fiyat"** anlaşmasıdır: müşteri sizin üzerinizden geldiğinde daha ucuza alırsa sizi atlamaz.

**Kurulum:** Panel → Firmalar → satıcıyı (KLON) ekleyin: kategori **Ürün talebi**, talep başı ücret ve isteğe bağlı "büyük proje"
ücreti (**50 adet ve üzeri** toplu talepler), satıcının satış e-postası. Otomatik iletim açıksa ürün talebi **yalnızca o ürünün
satıcısına** gider (panelde firma adı satıcı adını içermeli veya e-posta alan adı satıcınınkiyle aynı olmalı). Panelden elle ürün
talebi de girilebilir (Talepler → Elle talep ekle → Ürün talebi).

- Ürün eklemek / düzenlemek: `src/lib/products.ts` (`PRODUCTS`, gruplar `PRODUCT_GROUPS`). Görseller `public/urunler/<slug>/1.webp …`
  (en uzun kenar ~1400 px, WebP). Yalnızca satıcının kendi çektiği fotoğrafları kullanın; satıcı sitesindeki **stok görseller**
  (dosya adında `-utc-` geçenler gibi) ve ünlü kişi içeren görseller lisans gereği eklenmedi. Metinleri satıcının sayfasından
  kopyalamayın, kendi cümlelerinizle yazın (kopya içerik SEO'ya zarar verir).
- Viski ürünleri (tütsü seti, talaş, soğutma taşı) Google Ads'te alkolle ilişkili ürün kuralına takılabilir; reklamda bu ürünleri
  öne çıkarmayın ya da "gurme/hediye" olarak konumlayın.
- Menüde ve alt bilgide (Türkçe) "Ürünler" bağlantısı vardır; site haritasına eklidir.

## Tedarikçi doğrulama

> **Şimdilik kapalı.** Firmalarla doğrudan anlaşıldığı için "Anlaşmalı firma olun" başvurusu gizli: menü, alt bilgi ve ana sayfadaki bağlantılar kaldırıldı, `/firma-ol` ve `/en/suppliers` ana sayfaya yönlendirir, site haritasında yer almaz. Firmaları panelden (**Firmalar → Yeni firma**) siz eklersiniz. Açmak için `src/config/site.ts` içinde `supplierSignup: true` yapın.

Firma başvuru formunda (`/firma-ol`, `/en/suppliers`):
- Ticari unvan, vergi dairesi ve vergi no / T.C. kimlik no zorunludur; numara kontrol hanesiyle doğrulanır (uydurma numaralar reddedilir).
- Vergi levhası yüklemek zorunludur; ticaret sicil gazetesi, faaliyet belgesi vb. isteğe bağlıdır. Belgeler `DATA_DIR/uploads/basvuru-<id>/` altında saklanır ve yalnızca panelden açılabilir.
- Üç zorunlu onay: doğruluk ve yetki beyanı, **Tedarikçi Koşulları** (`/firma-kosullari`) ve KVKK. Her onay tarih/saat, IP, tarayıcı bilgisi ve koşulların sürümüyle kaydedilir (delil).
- Koşulları değiştirirseniz `src/config/site.ts` içindeki `supplierTermsVersion` değerini güncelleyin.

Panelde başvurunun "Kimlik bilgileri, belgeler ve onaylar" bölümünden belgeleri açın ve kontrol listesini uygulayın; "Firma olarak ekle" bilgileri ön doldurur ve firmayı başvurusuyla ilişkilendirir.

## Diller (Türkçe / İngilizce)

- Türkçe varsayılandır ve adreslerde önek yoktur (`/depo-rafi`); İngilizce `/en` altındadır (`/en/warehouse-racking`).
- Üst menüdeki **TR | EN** seçici, aynı sayfanın diğer dildeki karşılığına geçer. Her sayfa Google'a `hreflang` ile eşini bildirir; site haritası da iki dili birlikte listeler.
- Metinler: arayüz `src/i18n/dict-tr.ts` ve `src/i18n/dict-en.ts`; bilgi sayfaları `src/lib/content.ts` (`RAF_PAGES_EN`, `OTOMASYON_PAGES_EN`); form seçenekleri `src/lib/catalog.ts` (`en` alanları); KVKK İngilizce çevirisi `src/views/privacy.tsx`.
- İngilizce formdan gelen talepler panelde **EN** rozetiyle görünür; WhatsApp karşılama mesajı İngilizce hazırlanır. Yurt dışı telefon numaraları (`+44 …`) kabul edilir.
- Yönetim paneli yalnızca Türkçedir.

## SEO ve yapay zekâ uyumu

- Her sayfanın kendi başlığı, açıklaması, kanonik adresi ve paylaşım görseli (Open Graph) vardır.
- Yapılandırılmış veri (JSON-LD): Organization, WebSite, Service, FAQPage, BreadcrumbList.
- `/sitemap.xml`, `/robots.txt` (yapay zekâ arama botlarına açık), `/llms.txt` (yapay zekâ asistanları için site özeti).
- Raf tipleri ve otomasyon hizmetleri için ayrı içerikli açılış sayfaları (`src/lib/content.ts`): metinleri buradan güncelleyin.
- Yazı tipi siteyle birlikte sunulur ve önceden yüklenir; yükleme sırasında sayfa kaymaz.

**Yayından sonra:** Google Search Console'a siteyi ekleyin (doğrulama kodu için `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`),
`https://sanateklifimvar.com/sitemap.xml` adresini gönderin. Google İşletme Profili açmak yerel aramalarda görünürlüğü artırır.

## Reklam açılış sayfaları

Her reklam grubunu kendi sayfasına yönlendirin; sayfa başlığı reklamla eşleşir ve formda ilgili seçenek seçili gelir:

| Reklam grubu | Açılış sayfası |
|---|---|
| Palet rafı | `/depo-rafi/palet-rafi` |
| Drive-in raf | `/depo-rafi/drive-in-raf` |
| Mezanin / asma kat | `/depo-rafi/mezanin-kat` |
| Hafif / orta yük rafı | `/depo-rafi/hafif-yuk-rafi` |
| Konsol (cantilever) raf | `/depo-rafi/konsol-raf` |
| Genel depo rafı | `/depo-rafi` |
| Otomasyon malzemesi | `/otomasyon/malzeme-tedariki` |
| Elektrik panosu | `/otomasyon/elektrik-panosu` |
| Otomasyon projesi | `/otomasyon/otomasyon-projesi` |

İngilizce reklamlar için: `/en/warehouse-racking/pallet-racking`, `/en/warehouse-racking/mezzanine-floors`,
`/en/warehouse-racking/drive-in-racking`, `/en/warehouse-racking/light-duty-shelving`, `/en/warehouse-racking/cantilever-racking`,
`/en/automation/components-supply`, `/en/automation/control-panels`, `/en/automation/automation-projects`.

## Reklam bağlantıları

Google Ads'te otomatik etiketleme (gclid) açıksa kaynak kendiliğinden kaydedilir. Diğer kanallarda bağlantılara utm ekleyin:

```
https://sanateklifimvar.com/depo-rafi?utm_source=google&utm_medium=cpc&utm_campaign=raf-arama
```

Panelde **Özet → Talepler nereden geldi?** tablosunda kampanya bazında talep sayısını görürsünüz.

## Kod yapısı

```
src/app/(tr)/            Türkçe sayfalar (/, /depo-rafi, /otomasyon, /firma-ol, /kvkk, /tesekkurler) ve /admin paneli
src/app/(en)/en/         İngilizce sayfalar (/en, /en/warehouse-racking, /en/automation, /en/suppliers, /en/privacy …)
src/views/               İki dilde ortak sayfa tasarımları (ana sayfa, kategori, teşekkür, firma, KVKK)
src/i18n/                Dil ayarları, adres eşleştirmeleri ve çeviri sözlükleri
src/actions/lead.ts      Site formları (doğrulama, spam koruması, dosya kaydı, bildirim)
src/actions/admin.ts     Panel işlemleri
src/lib/catalog.ts       Kategoriler, form seçenekleri (TR/EN), durumlar
src/lib/content.ts       Bilgi sayfalarının metinleri (TR/EN)
src/lib/db.ts            SQLite (node:sqlite) bağlantısı ve şema (göç adımları)
src/lib/leads.ts         Veri erişimi ve özet metinleri
src/config/site.ts       Site ayarları
```
