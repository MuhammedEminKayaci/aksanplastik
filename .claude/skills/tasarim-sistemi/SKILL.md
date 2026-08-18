---
name: tasarim-sistemi
description: Aksan Ambalaj sitesinde görünen herhangi bir şey inşa ederken veya değiştirirken bu skill'i kullan — sayfa düzeni, komponent, buton, form, kart, navigasyon, renk, tipografi, boşluk, animasyon, responsive davranış, ikon. Tasarım token'ları, komponent kuralları, erişilebilirlik ve performans sınırlarını uygular. "tasarım", "görünüm", "renk", "font", "layout", "responsive", "mobil", "komponent", "buton", "CSS", "stil", "arayüz", "ana sayfa" geçtiğinde devreye gir. Bu sitede tasarım kararları SEO ve dönüşümle iç içe — şablon görünen bir site rakipleri elemek hedefini baştan kaybettirir.
---

# Tasarım Sistemi — Aksan Ambalaj

## Tasarım tezi

Bu bir sanayi firmasının sitesi. Alıcı estetikten etkilenmeye gelmiyor; **ciddi bir üreticiyle mi konuştuğunu anlamaya** geliyor. O yüzden tasarımın işi süslemek değil, güven vermek ve bilgiyi hızlı okutmak.

Aynı anda: hazır tema gibi görünen bir site bu güveni öldürür. Türkiye'de ambalaj sektörü sitelerinin çoğu aynı üç şablondan çıkma — stok görsel kaydırıcı, mavi gradient, "Kalitede Öncü" başlığı. Rakipleri elemek istiyorsak fark tam olarak burada başlıyor: **gerçek üretim fotoğrafları, gerçek rakamlar, kendine ait bir tipografi ve boşluk ritmi.**

Estetik yön kararı (palet, tipografi) ana sayfa tasarım oturumunda birlikte verilir ve `src/styles/tokens.css` dosyasına yazılır. Bu skill o kararların *nasıl uygulanacağını* yönetir.

## Token disiplini

**Tek doğru kaynak: `src/styles/tokens.css`.** Komponentlerde ham değer yazılmaz.

```css
/* Yanlış */
.btn { background: #1a4d8f; padding: 12px 24px; font-size: 15px; }

/* Doğru */
.btn { background: var(--color-accent); padding: var(--space-3) var(--space-5); font-size: var(--text-sm); }
```

Sebep pratik: 40 sayfalık bir sitede rengi değiştirmek istediğinde tek dosyaya dokunmak ile 200 dosyada arama yapmak arasındaki fark. Ham değer gördüğün her yer, gelecekteki bir hatadır.

Token kategorileri: `--color-*`, `--space-*`, `--text-*`, `--font-*`, `--radius-*`, `--shadow-*`, `--border-*`, `--container-*`.

## Boşluk ve ritim

Boşluk **4px tabanlı bir ölçekten** seçilir (4, 8, 12, 16, 24, 32, 48, 64, 96). Ara değer uydurma — `padding: 13px` yazdığın an sistem çöker.

Bir tasarımı amatörden ayıran en büyük tek şey boşluk tutarlılığıdır. İlişkili öğeler birbirine yakın, ilişkisiz öğeler uzak (yakınlık ilkesi). Bir kartın içindeki başlık ile metin arası, kartlar arasındaki boşluktan **belirgin şekilde küçük** olmalı — değilse göz grupları ayırt edemez.

## Tipografi

- En fazla **2 yazı tipi ailesi**, en fazla **2 ağırlık** her birinden. Her ek ağırlık performans bütçesinden yiyor.
- Self-host, `font-display: swap`, `preload` ile ilk ekran fontu. Google Fonts CDN kullanma.
- Gövde metni satır uzunluğu **60–75 karakter** (`max-width: 65ch`). Tam genişlik metin okunmaz.
- Gövde satır yüksekliği 1.6–1.7; başlıklarda 1.1–1.25.
- Mobilde gövde metni **16px'in altına inmez** — altına inince iOS Safari sayfayı zoom'lar.
- Tipografi ölçeği tutarlı bir orandan türer (örn. 1.25). Her başlık için rastgele boyut seçme.

## Renk

- **Kontrast pazarlık konusu değil:** gövde metni ≥ 4.5:1, büyük başlık ≥ 3:1, buton metni ≥ 4.5:1 (WCAG AA). Açık gri üzerine açık gri metin, "modern" değil okunmaz.
- Vurgu rengi az kullanılır — her yer vurguysa hiçbir yer vurgu değildir. Ana eylem çağrısı (teklif al) sayfadaki en dikkat çekici renkli öğe olmalı.
- Bilgi rengi tek başına anlam taşımaz (renk körlüğü): "kırmızı = stokta yok" yerine ikon veya metin de olsun.
- Karanlık mod bu proje için **kapsam dışı**. Kurumsal B2B sitesinde karşılığı yok, bakım yükü var.

## Komponent kuralları

- Komponentler `src/components/` altında, tek sorumlulukla, PascalCase `.astro` dosyaları.
- Stil komponentin kendi `<style>` bloğunda (Astro otomatik kapsar). Global stil sadece `tokens.css` ve `global.css`.
- Bir komponent 150 satırı geçtiyse muhtemelen iki komponenttir.
- **Interaktivite için önce CSS, sonra 20 satır vanilla JS, en son framework.** Açılır menü, akordeon, sekme — üçü de JS'siz veya çok az JS ile yapılabilir. `client:*` direktifi eklemek bilinçli bir karar olmalı, refleks değil.

## Responsive

- **Mobil önce.** Ambalaj alıcısının önemli kısmı telefondan arıyor ve Google mobil sürümü indeksliyor.
- Kırılma noktaları içeriğin bozulduğu yerde seçilir, cihaz adına göre değil.
- Sabit yükseklik verme; içerik uzayınca taşar.
- Dokunma hedefleri en az **44×44px**. Yan yana dizilmiş küçük ikon linkler mobilde tıklanamaz.
- Tablo taşarsa `overflow-x: auto` ile kendi içinde kaysın — **sayfa gövdesi asla yatay kaymaz.**

## Erişilebilirlik

Erişilebilirlik burada ayrı bir iş değil; aynı işaretleme hem ekran okuyucuyu hem Googlebot'u besliyor.

- Anlamlı HTML: `<nav>`, `<main>`, `<article>`, `<button>`, `<a>`. Tıklanabilir `<div>` yazma — klavyeyle erişilemez ve Google link saymaz.
- Her form alanının `<label>`'ı var (placeholder etiket değildir — yazarken kaybolur).
- Görünür `:focus-visible` durumu. Odak halkasını kaldırma.
- Görsellerde `alt`; dekoratifse `alt=""`.
- Klavyeyle baştan sona gezilebilmeli.
- `prefers-reduced-motion` ile animasyonlar kapanır.

## Hareket

Az ve amaçlı. Animasyon dikkati yönlendirmek içindir, gösteri için değil.

- Süre 150–250 ms; daha uzunu yavaş hissettirir.
- Sadece `transform` ve `opacity` animasyonla — `width`, `height`, `top` animasyonu layout hesabı tetikler ve takılır.
- Sayfa yüklenirken içeriğin "belirmesi" **yapılmaz**: LCP'yi geciktirir, algılanan hızı düşürür ve JS kapalıysa içerik hiç görünmez.
- Otomatik oynayan kaydırıcı yok. Kimse beklemiyor, CLS üretiyor ve mobilde yer yiyor.

## Görsel varlıklar

- Ürün fotoğrafları tutarlı çerçeve ve arka planda — karışık arka planlı fotoğraf koleksiyonu ucuz gösterir.
- Stok görsel kullanma. Gerçek tesis/ürün fotoğrafı yoksa illüstrasyon veya tipografik çözüm üret, sahte "mutlu iş insanları" görseli koyma.
- İkonlar inline SVG (`currentColor` ile), ikon fontu değil.
- Favicon ve OG görseli gerekiyorsa `visual-asset-generator` ajanı kullanılabilir.

## Bitirmeden önce

Bir arayüzü bitirdiğini söylemeden önce gerçekten kontrol et:

1. 360px genişlikte yatay kayma var mı?
2. Metin kontrastları AA geçiyor mu?
3. Klavyeyle tüm etkileşimli öğelere ulaşılıyor mu, odak görünür mü?
4. Ham renk/boşluk değeri kaldı mı? (`grep -rE '#[0-9a-fA-F]{3,6}|[0-9]+px' src/components/`)
5. Eklenen JS performans bütçesi içinde mi? (`seo-teknik` skill'i)
6. Gerçek içerikle mi test edildi — "Lorem ipsum" ile güzel görünen tasarım, 40 karakterlik gerçek ürün adıyla bozulabilir.
