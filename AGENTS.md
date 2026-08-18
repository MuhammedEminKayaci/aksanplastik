# Aksan Ambalaj — Proje Kuralları

## Ne yapıyoruz

Aksan Plastik Ambalaj (İstanbul/Bağcılar, 2001) için yeni kurumsal site.
Eski site 2001 teknolojisi: FrontPage, tablo layout, Flash slayt, WINDOWS-1254.
Tek iş hedefi: **ambalaj ürünleri aranırken organik sonuçlarda ilk sırada olmak.**

Rakipler: `vetasplastik.com` (blog/içerik üzerinden kazanıyor, TR+EN),
`modiplastik.com` (ürün genişliği + TR/EN/DE, ama URL'lerinde ID var).
İkisinin de açığı ürün sayfalarının ince olması — teknik tablo, kullanım
senaryosu ve SSS yok. **Farkımız oradan gelecek.**

**Marka adı çakışıyor:** `aksanplastik.com.tr` ve `06aksanplastik.com` başka
firmalar. "Aksan Plastik" araması bölünmüş — marka kelimesine yatırım yapma,
ürün/kategori kelimelerine yatır. Marka tarafında Organization schema +
tutarlı NAP + Google İşletme Profili ile entity sinyali güçlendirilir.

## Skill'ler — ne zaman hangisi

Bu üçü bu proje için yazıldı, `.claude/skills/` altında:

| Skill | Ne zaman |
|---|---|
| `seo-teknik` | Herhangi bir sayfa/layout/route/komponent oluştururken veya düzenlerken |
| `seo-icerik` | Kullanıcıya görünen herhangi bir metin yazarken; anahtar kelime araştırmasında |
| `tasarim-sistemi` | Görünen herhangi bir şeyi inşa ederken |

Çoğu iş üçünü de tetikler. Sıralama: içerik ne diyeceğini, SEO nasıl
işaretleneceğini, tasarım nasıl görüneceğini belirler.

## Stack ve kısıtlar

- **Astro 7.2** (TypeScript), içerik Markdown content collections, **statik HTML** çıktı.
- **Barındırma: paylaşımlı cPanel/Plesk.** Node.js çalışmayabilir — bu yüzden
  sunucuda hiçbir şey çalışmıyor, sadece HTML dosyaları duruyor. SSR, API
  route, veritabanı **kullanma**. İletişim formu için tek dosyalık PHP endpoint.
- **Panel gün 1'de yok, sonra gelecek.** İçerik Markdown'da yaşadığı için
  Sveltia/Decap CMS (tarayıcıda çalışan, git'e yazan, sunucu istemeyen)
  sonradan sunucu değişikliği olmadan eklenebilir. Bu kararı bozacak bir
  mimari seçim yapma.
- Dil: şu an TR, mimari çok dilli (`/tr/` prefix'i baştan var, `/en/` sonra).
- Dönüşüm hedefi: **teklif formu + WhatsApp.** E-ticaret yok.
- Tasarım: Tailwind yok. Token'lı düz CSS + Astro'nun kapsamlı `<style>` blokları.

### Doğrulanmamış kısıtlar

Bunlar netleşmeden ilgili işi bitmiş sayma:

- Sunucu Linux/Apache mı, Windows/IIS mi? (`.htaccess` mi `web.config` mi)
- PHP sürümü (form endpoint'i için)
- Firmanın güncel ürün listesi — eski sitedeki 12 üründen geniş olabilir
- Ürünlerin gerçek ölçü/mikron/minimum sipariş değerleri
- Posta kodu, koordinatlar, çalışma saatleri, WhatsApp numarası, sosyal profiller

## Yapı

```
src/
  data/site.ts          firma sabitleri + IS_LIVE bayrağı — NAP tek kaynağı
  lib/schema.ts         JSON-LD üreticileri
  components/seo/       SeoHead, JsonLd
  layouts/BaseLayout    <head> sözleşmesi buradan geçer
  styles/tokens.css     tasarım token'ları — ham değer yazma
  content/              urunler/ kategoriler/ blog/ (_sablon.md dosyaları örnek)
  pages/tr/             tüm sayfalar dil prefix'i altında
docs/seo/               anahtar kelime haritası
```

## Değişmez kurallar

- **`IS_LIVE`** (`src/data/site.ts`) yayın gününe kadar `false`. Tüm `noindex`
  ve `robots.txt` davranışı buna bağlı — canlıya `noindex` ile çıkmak en pahalı
  ve en sık yapılan hata, o yüzden tek bayrağa bağlandı.
- **Adres/telefon hiçbir yerde elle yazılmaz**, `COMPANY` sabitinden okunur.
  NAP tutarsızlığı yerel SEO'da en sık sıralama kaybı sebebi.
- **Veri uydurma.** Fiyat, sertifika, müşteri yorumu, ölçü, minimum sipariş —
  firmadan doğrulanmadan yazılmaz. Yer tutucu gerekiyorsa
  `<!-- DOĞRULANACAK: ... -->` ile işaretle ki yayına kaçmasın.
- **Slug bir kere yayınlandıktan sonra değişmez.** Değişmesi gerekiyorsa 301
  şart ve `.claude/skills/seo-teknik/references/301-yonlendirme.md` güncellenir.
- **Sayfa başına JS ≤ 20 KB.** `client:*` direktifi bilinçli bir karar olmalı.
- Bir işi bitirdiğini söylemeden önce `npm run build` çalıştır ve `dist/`
  içindeki HTML'e bak — varsaymakla yetinme.

## Development

Dev sunucusunu arka planda başlat:

```
astro dev --background
```

Yönetim: `astro dev stop`, `astro dev status`, `astro dev logs`.

```bash
npm run build    # statik build → dist/
npm run preview  # build çıktısını yerelde sun
```

## Astro dokümantasyonu

Tam doküman: https://docs.astro.build

- [Sayfalar, dinamik route, middleware](https://docs.astro.build/en/guides/routing/)
- [Astro komponentleri](https://docs.astro.build/en/basics/astro-components/)
- [İçerik koleksiyonları](https://docs.astro.build/en/guides/content-collections/)
- [Stil](https://docs.astro.build/en/guides/styling/)
- [Çok dillilik](https://docs.astro.build/en/guides/internationalization/)
