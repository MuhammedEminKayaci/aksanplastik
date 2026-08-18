# JSON-LD Şablonları — Aksan Ambalaj

Bu şablonlar `src/components/seo/JsonLd.astro` üzerinden basılır. Elle `<script>` yazma — tek yerden basmak, şema tipini unutmayı ve geçersiz JSON üretmeyi engeller.

Doğrulama: https://search.google.com/test/rich-results

## Ortak kimlikler

Aynı varlığı her sayfada yeniden tanımlamak yerine `@id` ile referans veriyoruz. Google böylece "bu hep aynı firma" diye anlıyor; entity sinyali güçleniyor. Marka adı üç firma arasında paylaşıldığı için bu bizde normalden önemli.

```
https://www.aksanplastik.com/#organization
https://www.aksanplastik.com/#website
```

## Organization — sadece ana sayfa

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.aksanplastik.com/#organization",
  "name": "Aksan Plastik Ambalaj San. ve Tic. Ltd. Şti.",
  "alternateName": "Aksan Ambalaj",
  "url": "https://www.aksanplastik.com/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://www.aksanplastik.com/logo.png",
    "width": 512,
    "height": 512
  },
  "foundingDate": "2001",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Evren Mah. Halkalı Cad. Seher Sok. No:22",
    "addressLocality": "Bağcılar",
    "addressRegion": "İstanbul",
    "postalCode": "34212",
    "addressCountry": "TR"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+90-212-656-89-72",
    "contactType": "sales",
    "areaServed": "TR",
    "availableLanguage": ["Turkish"]
  },
  "email": "iletisim@aksanplastik.com",
  "sameAs": []
}
```

`sameAs` alanına firmanın gerçek sosyal medya ve dizin profilleri girer (LinkedIn, Google İşletme Profili, sektör rehberleri). Marka çakışması yaşadığımız için bu alan dolu olmalı — Google'ın hangi "Aksan Plastik" olduğumuzu ayırt etmesini sağlayan ana sinyal bu. Profil yoksa alanı boş bırak, uydurma link koyma.

`postalCode` doğrulanmalı — eski sitede yazmıyor.

## WebSite — sadece ana sayfa

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.aksanplastik.com/#website",
  "url": "https://www.aksanplastik.com/",
  "name": "Aksan Ambalaj",
  "publisher": { "@id": "https://www.aksanplastik.com/#organization" },
  "inLanguage": "tr-TR"
}
```

Site içi arama kutusu gerçekten yoksa `potentialAction`/`SearchAction` **ekleme** — çalışmayan bir arama URL'i bildirmek geçersiz schema sayılır.

## BreadcrumbList — ana sayfa hariç her sayfa

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://www.aksanplastik.com/tr/" },
    { "@type": "ListItem", "position": 2, "name": "Ürünler", "item": "https://www.aksanplastik.com/tr/urunler/" },
    { "@type": "ListItem", "position": 3, "name": "Kargo Poşeti", "item": "https://www.aksanplastik.com/tr/urunler/kargo-poseti/" }
  ]
}
```

Breadcrumb, arama sonucunda URL yerine okunabilir yol gösterir — tıklama oranını ölçülebilir biçimde artırır. Sayfadaki görsel breadcrumb ile schema **birebir aynı** olmalı.

## Product — ürün sayfaları

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Kargo Poşeti",
  "description": "E-ticaret gönderileri için kilitli, opak kargo poşeti. 30x40–50x60 cm arası standart ölçüler, 60 mikron.",
  "image": ["https://www.aksanplastik.com/urunler/kargo-poseti.jpg"],
  "brand": { "@type": "Brand", "name": "Aksan Ambalaj" },
  "manufacturer": { "@id": "https://www.aksanplastik.com/#organization" },
  "material": "LDPE",
  "category": "Kargo ve E-ticaret Ambalajları",
  "additionalProperty": [
    { "@type": "PropertyValue", "name": "Ölçüler", "value": "30x40, 35x45, 40x50, 50x60 cm" },
    { "@type": "PropertyValue", "name": "Kalınlık", "value": "60 mikron" },
    { "@type": "PropertyValue", "name": "Minimum Sipariş", "value": "10.000 adet" }
  ],
  "offers": {
    "@type": "Offer",
    "availability": "https://schema.org/InStock",
    "priceCurrency": "TRY",
    "price": "0",
    "priceValidUntil": "2027-12-31",
    "url": "https://www.aksanplastik.com/tr/urunler/kargo-poseti/",
    "seller": { "@id": "https://www.aksanplastik.com/#organization" }
  }
}
```

**Fiyat konusunda dikkat.** Teklif usulü çalışıyoruz, yayınlanmış fiyat yok. `price: "0"` yazmak teknik olarak geçerli ama Google zaman zaman bunu "ücretsiz" diye gösteriyor — istenmeyen bir görünüm. Gerçek fiyat aralığı verilemiyorsa daha güvenli yol `offers` bloğunu tamamen çıkarmaktır: zengin sonuç görünümünü kaybederiz ama yanlış bilgi vermeyiz. **Uydurma fiyat yazmak seçenek değil.**

`aggregateRating` ve `review` alanlarını **gerçek, doğrulanabilir müşteri yorumu olmadan ekleme.** Uydurma yorum işaretlemesi Google'ın manuel işlem uyguladığı ihlallerden biri.

`additionalProperty` değerleri firmadan doğrulanmadan yazılmaz — yukarıdaki rakamlar örnektir.

## FAQPage — SSS bölümü olan sayfalar

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Kargo poşeti kaç mikron olmalı?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Standart e-ticaret gönderileri için 60 mikron yeterlidir. Ağır veya köşeli ürünlerde 70–80 mikron önerilir."
      }
    }
  ]
}
```

Kural: schema'daki soru ve cevap, sayfada **görünen** metinle birebir aynı olmalı. Sayfada olmayan bir SSS'yi schema'ya koymak ihlaldir.

## Article — blog yazıları

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Kargo Poşeti Kaç Mikron Olmalı?",
  "description": "...",
  "image": ["https://www.aksanplastik.com/blog/kargo-poseti-mikron.jpg"],
  "datePublished": "2026-08-20",
  "dateModified": "2026-08-20",
  "author": { "@type": "Person", "name": "Ad Soyad" },
  "publisher": { "@id": "https://www.aksanplastik.com/#organization" },
  "mainEntityOfPage": "https://www.aksanplastik.com/tr/blog/kargo-poseti-mikron-secimi/",
  "inLanguage": "tr-TR"
}
```

`author` gerçek bir kişi olmalı — E-E-A-T sinyali. "Admin" veya firma adı yazmak sinyali zayıflatır. Yazarın kim olduğu firmadan öğrenilmeli.

`headline` 110 karakteri geçmemeli (Google sınırı).

## LocalBusiness — iletişim sayfası

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.aksanplastik.com/tr/iletisim/#localbusiness",
  "name": "Aksan Plastik Ambalaj San. ve Tic. Ltd. Şti.",
  "image": "https://www.aksanplastik.com/tesis.jpg",
  "url": "https://www.aksanplastik.com/tr/iletisim/",
  "telephone": "+90-212-656-89-72",
  "faxNumber": "+90-212-655-99-23",
  "email": "iletisim@aksanplastik.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Evren Mah. Halkalı Cad. Seher Sok. No:22",
    "addressLocality": "Bağcılar",
    "addressRegion": "İstanbul",
    "postalCode": "34212",
    "addressCountry": "TR"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 0, "longitude": 0 },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "08:30",
      "closes": "18:00"
    }
  ],
  "parentOrganization": { "@id": "https://www.aksanplastik.com/#organization" }
}
```

`geo` koordinatları gerçek değerlerle doldurulmalı, `0,0` ile yayına çıkmamalı (Atlantik'te bir noktayı işaret eder). Çalışma saatleri firmadan doğrulanmalı.

**NAP tutarlılığı:** Buradaki isim, adres ve telefon; Google İşletme Profili, sektör rehberleri ve sitedeki footer ile **karakter karakter aynı** olmalı. Yerel SEO'da tutarsız NAP en sık görülen sıralama kaybı sebebi — özellikle marka adı paylaşılan bir firmada.

## Doğrulanması gereken alanlar

Aşağıdakiler henüz firmadan teyit edilmedi; yayına çıkmadan önce kesinleşmeli:

- Posta kodu
- Tesis koordinatları
- Çalışma saatleri
- Sosyal medya / Google İşletme Profili adresleri (`sameAs`)
- Blog yazarı adı
- Ürünlerin gerçek ölçü, mikron ve minimum sipariş değerleri
