---
name: seo-teknik
description: Aksan Ambalaj sitesinde herhangi bir sayfa, layout, komponent, route veya içerik dosyası oluştururken ya da düzenlerken bu skill'i kullan. URL yapısı, <head> sözleşmesi, başlık hiyerarşisi, JSON-LD schema, hreflang, sitemap/robots, görsel optimizasyonu ve performans bütçesi kurallarını uygular. Yeni .astro sayfası, ürün/kategori sayfası, blog yazısı, layout veya navigasyon eklenirken; ayrıca "SEO", "meta", "schema", "sitemap", "canonical", "hız", "Lighthouse", "Core Web Vitals", "indeksleme", "Google", "sıralama" gibi kelimeler geçtiğinde mutlaka devreye gir — kullanıcı SEO'dan hiç bahsetmese bile, bu projede her sayfa organik trafik için üretiliyor.
---

# Teknik SEO — Aksan Ambalaj

## Neden bu kurallar var

Bu site tek bir iş hedefi için var: ambalaj ürünleri aranırken organik sonuçlarda ilk sırada çıkmak. Rakiplerin (Vetaş, Modi) sayfaları teknik olarak fena değil ama **ince** — ürün sayfalarında ölçü/malzeme tablosu, kullanım senaryosu, SSS yok. Bizim avantajımız oradan gelecek: her ürün sayfası, o ürünü arayan kişinin bütün sorularını cevaplayan tek sayfa olacak.

Marka adı üzerinden savaşmıyoruz — "Aksan Plastik" adını en az iki firma daha kullanıyor, o arama bölünmüş. Kazanacağımız yer ürün ve kategori aramaları: "kargo poşeti üreticisi", "baskılı market poşeti toptan", "şrink naylon rulo" gibi ticari niyeti yüksek sorgular.

Aşağıdaki kuralların çoğu tek tek küçük görünür. Etkileri birikimli: 50 sayfada tutarlı uygulanan bir kural, tek sayfada uygulanan mükemmel bir çözümden değerlidir. **Tutarlılık > mükemmellik.**

## URL kuralları

```
/tr/                                              ana sayfa
/tr/urunler/                                      ürün hub'ı
/tr/urunler/<kategori-slug>/                      kategori   ← head keyword hedefi
/tr/urunler/<kategori-slug>/<urun-slug>/          ürün       ← long-tail hedefi
/tr/blog/<yazi-slug>/
/tr/kurumsal/<sayfa-slug>/
/tr/iletisim/
```

- **Dil prefix'i her zaman var.** Şu an sadece `/tr/` dolu ama `/en/` sonradan eklendiğinde tek bir TR URL'i değişmemeli. Kök `/` → `/tr/` yönlendirir.
- **Slug'da ID yok.** Modi'nin `/urunler/kargo-poseti/16` yapısı zayıf; sayı hiçbir arama sinyali taşımıyor.
- **Slug Türkçe karakter içermez, tire ile ayrılır, sadece küçük harf.** `şrink-naylon-rulo` değil `srink-naylon-rulo`. Türkçe karakterli URL'ler paylaşımlarda bozuk kodlanıyor ve bağlantı değeri kaybediyor.
- **Sondaki slash var ve tutarlı.** Astro `trailingSlash: 'always'` ile yapılandırıldı; tek bir sayfanın bile bunun dışına çıkması çift indeksleme demek.
- **Slug bir kere yayınlandıktan sonra değişmez.** Değişmesi gerekiyorsa eskisinden yenisine 301 şart — `references/301-yonlendirme.md`.
- **Slug anahtar kelimenin kendisidir.** Slug'ı içerikten değil, arama hacmi verisinden türet. Emin değilsen `seo-icerik` skill'indeki Semrush akışını çalıştır.

## Her sayfanın `<head>` sözleşmesi

Hiçbir sayfa bunlar olmadan yayına çıkmaz. Bunları tek tek sayfalara elle yazmak yerine `src/layouts/BaseLayout.astro` içindeki `<SeoHead />` komponentine props geçir — elle yazılan meta etiketi er ya da geç unutulur.

| Etiket | Kural |
|---|---|
| `<title>` | 50–60 karakter. Kalıp: `<Ana anahtar kelime> \| Aksan Ambalaj`. Anahtar kelime **başta**. |
| `<meta name="description">` | 140–160 karakter. Sıralama faktörü değil ama tıklama oranını belirler — bir fayda ve bir eylem çağrısı içersin. |
| `<link rel="canonical">` | Her sayfada, mutlak URL, kendine işaret eder. |
| `<link rel="alternate" hreflang>` | Her dil için + `x-default`. Şu an sadece `tr` var; yapı hazır dursun. |
| `<meta property="og:*">` | title, description, image (1200×630), url, type, locale. |
| `<meta name="twitter:card">` | `summary_large_image`. |
| `<html lang="tr">` | Sayfanın diline göre. |

Yazılmayacaklar: `meta keywords` (2009'dan beri ölü — eski sitede hâlâ leğen/kova yazıyor, komik duruma düşmeyelim), `revisit-after`, `distribution`, `rating`. Bunlar hiçbir arama motoru tarafından okunmuyor.

## Başlık hiyerarşisi

- Sayfada **tek bir `<h1>`**, ana anahtar kelimeyi içerir, logoda değil içerikte.
- `<h2>`–`<h3>` atlanmadan iner. Görsel boyut için heading seçme — boyut CSS'in işi, heading anlamın işi.
- Bölüm başlıkları soruyu cevaplar biçimde yazılır ("Kargo poşeti hangi mikronda olmalı?"), süsleme olarak değil ("Kalite"). Sorulara cevap veren başlıklar hem öne çıkan snippet'lere hem de yapay zekâ özetlerine yem olur.

## JSON-LD structured data

Schema, Google'a sayfanın *ne olduğunu* söyler. Rakiplerin ikisinde de eksik — burası bedava fark.

| Sayfa tipi | Zorunlu schema |
|---|---|
| Tüm sayfalar | `Organization` (sadece ana sayfada, `@id` ile referanslanır) + `BreadcrumbList` |
| Ana sayfa | `Organization` + `WebSite` |
| Kategori | `CollectionPage` + `BreadcrumbList` |
| Ürün | `Product` (+ `offers` teklif usulü olduğu için `PriceSpecification` yerine `AggregateOffer`/iletişim) + `BreadcrumbList` |
| Blog | `Article` + `BreadcrumbList` |
| SSS bölümü olan her sayfa | `FAQPage` |
| İletişim | `LocalBusiness` (adres/telefon eski siteyle **birebir aynı** olmalı) |

Hazır şablonlar: `references/jsonld-sablonlari.md`. **Uydurma veri yazma** — fiyatın yoksa `offers` alanına sahte fiyat koyma, olmayan yorumu `aggregateRating` olarak yazma. Google bunu manuel işlemle cezalandırıyor ve geri dönüşü zor.

## Görseller

Görseller bu sitede en büyük performans riski — ürün fotoğrafı çok.

- Astro'nun `<Image />` / `<Picture />` komponentini kullan, `<img>` yazma. Otomatik AVIF/WebP + boyutlandırma veriyor.
- `width`/`height` **her zaman** verilir → layout shift (CLS) sıfırlanır.
- İlk ekranda görünen görsel `loading="eager"` + `fetchpriority="high"`, gerisi `loading="lazy"`.
- `alt` metni ürünü tarif eder, anahtar kelime doldurma yapılmaz. "Baskılı kırmızı market poşeti, 30x40 cm" iyi; "poşet, ambalaj, poşet üreticisi, ucuz poşet" spam.
- Dosya adı da slug gibi: `baskili-market-posetleri-30x40.jpg`, `IMG_4471.jpg` değil.

## Performans bütçesi

Statik HTML seçmemizin tek sebebi hız. Bu bütçeyi aşan bir değişiklik, sebebini yazmadan girmez:

- **Sayfa başına JS ≤ 20 KB** (gzip). Astro varsayılanı 0 KB — her `client:*` direktifi bu bütçeden yer. Bir davranışı vanilla JS ile 20 satırda çözebiliyorsan framework yükleme.
- **LCP < 2.0 sn**, **CLS < 0.1**, **INP < 200 ms** (mobil, 4G).
- **Web font en fazla 2 ağırlık**, `font-display: swap`, self-host. Google Fonts CDN'i hem ekstra bağlantı hem KVKK açısından gereksiz risk.
- Üçüncü parti script: sadece analytics. Chat widget / popup eklentisi eklemeden önce LCP etkisini ölç.

## İç linkleme

Google bir sayfayı ancak ona link varsa keşfeder ve link yapısı hangi sayfanın önemli olduğunu söyler.

- Her ürün sayfası → kendi kategorisine ve en az 2 kardeş ürüne link verir.
- Her kategori → altındaki tüm ürünlere link verir (yatay kaydırmalı liste değil, gerçek `<a>` listesi).
- Her blog yazısı → bahsettiği en az 1 ürün/kategori sayfasına link verir. Blog'un işi ürün sayfasına yetki aktarmak.
- Bağlantı metni açıklayıcı: "kargo poşetleri" iyi, "buraya tıklayın" değersiz.
- **Yetim sayfa bırakma** — hiçbir sayfadan link almayan sayfa, sitemap'te olsa bile zayıf kalır.

## Sitemap ve robots

- `@astrojs/sitemap` otomatik üretir; `astro.config.mjs` içindeki `site` alanı doğru domain olmalı yoksa sitemap kırık çıkar.
- `robots.txt` sitemap'e işaret eder. Yayına kadar `noindex`, yayın günü **kaldırmayı unutma** — canlıya `noindex` ile çıkmak en sık yapılan ve en pahalı hatadır.
- Teşekkür/form sonuç sayfaları `noindex`.

## Yayın öncesi kontrol listesi

Bir sayfayı bitirdiğini söylemeden önce bunları gerçekten kontrol et, varsaymakla yetinme:

1. `npm run build` hatasız geçiyor mu?
2. Üretilen HTML'de `<title>`, description, canonical, JSON-LD var mı? (`dist/` içindeki dosyayı aç ve bak)
3. Tek `<h1>` var mı?
4. Tüm görsellerde `alt`, `width`, `height` var mı?
5. Sayfa herhangi bir yerden link alıyor mu?
6. JSON-LD geçerli mi? (search.google.com/test/rich-results)
7. Bütçeyi aşan JS eklendi mi?

## Daha fazlası

- `references/jsonld-sablonlari.md` — kopyalanabilir JSON-LD şablonları
- `references/301-yonlendirme.md` — eski `.htm` URL'lerinden yeni yapıya geçiş haritası ve `.htaccess`
- Anahtar kelime seçimi, metin yazımı ve içerik stratejisi için → `seo-icerik` skill'i
