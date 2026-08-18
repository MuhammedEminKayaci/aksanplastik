---
name: seo-icerik
description: Aksan Ambalaj sitesi için herhangi bir kullanıcıya görünen metin yazarken veya düzenlerken bu skill'i kullan — ürün açıklaması, kategori metni, blog yazısı, ana sayfa bölüm metni, başlık, buton yazısı, meta description, SSS. Ayrıca anahtar kelime araştırması, kategori/slug isimlendirme, rakip içerik analizi ve içerik takvimi çalışmalarında devreye gir. "metin", "içerik", "yazı", "başlık", "anahtar kelime", "keyword", "blog", "açıklama", "copy", "Semrush", "arama hacmi" geçtiğinde mutlaka kullan. Türkçe B2B ambalaj alıcısına yazıyoruz; şablon metin ve yapay zekâ klişeleri bu projede en büyük kalite riski.
---

# İçerik ve Anahtar Kelime — Aksan Ambalaj

## Kime yazıyoruz

Okuyucumuz tüketici değil, **satın alma kararı veren bir işletme insanı**: market zinciri satın almacısı, tekstilci, e-ticaret operasyoncusu, restoran işletmecisi, matbaacı. Google'a "kargo poşeti üreticisi" yazıp giriyor ve kafasında üç soru var:

1. Bu firma benim istediğim ölçüde/özellikte üretiyor mu?
2. Benim adetimle çalışır mı? (minimum sipariş)
3. Ciddi bir firma mı, yoksa aracı mı?

Bu üç soruya sayfanın ilk ekranında cevap veren firma işi alır. **Metin yazarken sürekli bu üç soruyu düşün.** Kimse "kalitede öncü, müşteri memnuniyeti odaklı" cümlesini okumak için gelmiyor.

## Ton

Doğrudan, teknik, abartısız. Bir ustanın müşteriyle konuşması gibi: rakam verir, ölçü söyler, yapamadığı şeyi de söyler.

**Kaçınılacak kalıplar** — Türk kurumsal sitelerinin klişeleri ve yapay zekâ kokusu veren yapılar:

| Yazma | Yaz |
|---|---|
| "Kalitede öncü, sektörde lider" | "2001'den beri Bağcılar'daki tesisimizde üretiyoruz" |
| "Müşteri memnuniyeti odaklı hizmet anlayışı" | "Numune 2 iş günü içinde kargoda" |
| "Geniş ürün yelpazemizle hizmetinizdeyiz" | "30x40'tan 70x100'e kadar 12 standart ölçü, özel ölçü de yapılır" |
| "Günümüz dünyasında ambalaj, sadece bir ürünü sarmaktan ibaret değildir" | (sil, doğrudan konuya gir) |
| "Sadece bir X değil, aynı zamanda bir Y" | (sil — bu kalıp yapay zekâ imzası) |
| "Peki, X nedir? Gelin birlikte inceleyelim!" | "X, şudur:" |

Süslü giriş paragrafı yazma. İlk cümle bilgi versin. Okuyucu zaten ne aradığını biliyor, ona ne aradığını anlatma.

## Anahtar kelime araştırması — Semrush akışı

**Kategori adı, slug ve H1 tahmine göre değil veriye göre seçilir.** "Naylon poşet" mi "plastik poşet" mi daha çok aranıyor sorusunun cevabı bir tercih meselesi değil, ölçülebilir bir şey. Sayfayı yazmadan önce:

1. `mcp__claude_ai_Semrush__keyword_research` ile tohum kelimeyi çalıştır, `database: "tr"` ver — varsayılan `us`, unutulursa veri tamamen alakasız gelir.
2. Hacim + zorluk (KD) + niyet birlikte bakılır. Ambalajda **hacmi düşük ama niyeti satın alma olan** kelime, hacmi yüksek bilgi amaçlı kelimeden değerlidir: "kargo poşeti fiyat" 500 arama, "poşet" 50.000 arama — ilki daha kârlı.
3. `mcp__claude_ai_Semrush__organic_research` ile `vetasplastik.com` ve `modiplastik.com` hangi kelimelerde sıralanıyor bak. Onların aldığı ama bizde sayfası olmayan kelimeler = doğrudan iş listesi.
4. Bulguları `docs/seo/anahtar-kelime-haritasi.md` dosyasına yaz: her satırda **hedef kelime → URL → arama hacmi → zorluk → niyet**. Bir kelime yalnızca bir URL'e atanır.

**Anahtar kelime yamyamlığı (cannibalization) yasağı:** İki sayfa aynı kelimeyi hedeflerse Google hangisini göstereceğini bilemez ve ikisi de düşer. Yeni sayfa açmadan önce haritaya bak — o kelimenin sayfası zaten varsa yeni sayfa değil, var olanı güçlendir.

## Ürün sayfası şablonu

Bu sayfa tipi bizim kazanma noktamız. Rakiplerin ürün sayfaları 100 kelime ve bir fotoğraf; bizimki alıcının bütün sorularını bitirecek. Sıra önemli — üstteki bölümler alıcının ilk sorularına denk geliyor.

1. **H1** — ürünün arandığı ad. `Kargo Poşeti`, "Ürünlerimiz > Kargo" değil.
2. **Özet paragraf (2–3 cümle)** — ne olduğu, kimin kullandığı, bizim ne yaptığımız. Anahtar kelime ilk 100 kelime içinde doğal biçimde geçsin.
3. **Teknik tablo** — burası sayfanın kalbi. Ölçüler, mikron/kalınlık, malzeme (LDPE/HDPE/PP), baskı imkânı ve renk sayısı, minimum sipariş adedi, teslim süresi. Bilinmeyen alanı boş bırakma, "talebe göre" yaz. *Bu tabloyu rakipler koymuyor; alıcının en çok aradığı bilgi bu.*
4. **Kullanım alanları** — hangi sektör, hangi senaryo. Uzun kuyruk aramaları bu bölümden gelir.
5. **Öne çıkan özellikler** — 4–6 madde, her biri somut fayda. "Dayanıklı" değil, "60 mikron takviyeli sap, 8 kg'a kadar taşır".
6. **SSS — en az 3 soru.** Gerçekten sorulan sorular yaz. `FAQPage` schema'sı buradan üretilir ve öne çıkan snippet'i kazandırır.
7. **Teklif çağrısı** — form + WhatsApp. Ölçü ve adet alanı önceden ürüne göre dolu gelsin.
8. **İlgili ürünler** — en az 2 kardeş ürüne link.

**Uzunluk hedefi 600–900 kelime**, ama kelime saymak için doldurma yapma. Söyleyecek şeyin bittiğinde dur — ince ama dürüst bir sayfa, şişirilmiş bir sayfadan iyidir.

## Kategori sayfası şablonu

Kategori sayfası head keyword'ü hedefler ("kargo poşeti") ve ürünlere dağıtır.

1. H1 = kategori anahtar kelimesi
2. 150–250 kelime giriş: bu kategori ne işe yarar, çeşitleri arasında nasıl seçim yapılır
3. Ürün kartları — gerçek `<a>` linkleriyle, hepsi görünür
4. "Nasıl seçilir?" bölümü — karar kriterleri (ölçü, mikron, baskı)
5. Kategori düzeyi SSS

## Blog stratejisi — konu kümesi

Blog'un işi ürün sayfalarına yetki ve trafik aktarmak. Rastgele "sektör haberleri" yazmıyoruz; her yazı bir ürün/kategori sayfasına bağlanır.

**Kümeleme mantığı:** Merkezde kategori sayfası, çevresinde o kategorinin sorularını cevaplayan yazılar, hepsi merkeze link verir.

Örnek küme — Kargo Poşeti:
- Merkez: `/tr/urunler/kargo-poseti/`
- `kargo-poseti-mikron-secimi` — "kargo poşeti kaç mikron olmalı"
- `kargo-poseti-olculeri` — "kargo poşeti ölçüleri tablosu"
- `e-ticaret-icin-ambalaj-secimi` — daha geniş, huninin üstü
- `kargo-poseti-vs-kutu-maliyet` — karşılaştırma, satın alma niyeti yüksek

Yazı konusu seçerken tek soru: **bunu arayan biri sonunda bizden ürün alabilir mi?** Cevap hayırsa yazma.

Her yazıda: tek H1, soru biçiminde H2'ler, en az 1 ürün sayfasına link, güncelleme tarihi, yazar (firma sahibi/teknik ekip — E-E-A-T için gerçek isim gerekir).

## E-E-A-T — deneyim sinyalleri

Google, ticari sayfalarda gerçek deneyim arıyor. Bizim elimizdeki gerçek varlıklar:

- **2001'den beri üretim** ve kurucunun hikâyesi (Mustafa Paslı, 1994'ten beri plastik/poşet imalatı) — bu gerçek bir deneyim sinyali, kullan.
- **Kendi tesisimizde üretim** — aracı değiliz. Bunu her ürün sayfasında bir cümleyle geçir.
- **Gerçek üretim fotoğrafları** — stok görsel kullanma. Makinelerin, tesisin, ürünlerin gerçek fotoğrafı hem dönüşümü hem güveni artırır.
- **Sertifikalar varsa** (ISO, gıdaya uygunluk belgesi) görselleriyle yayınla.

Uydurma yok: olmayan sertifikayı, olmayan müşteri sayısını, olmayan yorumu yazma. Yakalanması kolay, cezası ağır.

## Metin yazmadan önce

Metin yazma isteği geldiğinde, elinde şunlar yoksa **önce sor** — uydurmak, sonradan düzeltmekten pahalıdır:

- Ürünün gerçek ölçüleri ve mikron aralığı
- Minimum sipariş adedi
- Baskı imkânı (kaç renk)
- Teslim süresi

Bu bilgiler firmadan gelmeli. Yer tutucu yazman gerekiyorsa `<!-- DOĞRULANACAK: ... -->` yorumuyla işaretle ki yayına kaçmasın.
