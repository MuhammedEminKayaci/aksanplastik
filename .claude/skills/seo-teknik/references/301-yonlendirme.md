# 301 Yönlendirme Haritası — Eski Site → Yeni Site

## Neden bu iş kritik

Eski site 2001'den beri yayında. O URL'lerin biriktirdiği bağlantı değeri, Google'ın hafızası ve dizinler/rehberlerden gelen linkler var. Yeni siteye geçerken bunlar **301 (kalıcı) yönlendirme** ile taşınmazsa sıfırdan başlarız ve mevcut sıralamalar da kaybolur.

Sık yapılan hata: her şeyi ana sayfaya yönlendirmek. Google bunu "soft 404" sayar ve bağlantı değerini aktarmaz. **Her eski URL, konu olarak en yakın yeni URL'e** gitmeli.

## Tam harita

Eski sitede toplam 18 URL var. Hepsinin karşılığı aşağıda.

### Ana sayfalar

| Eski URL | Yeni URL |
|---|---|
| `/index.htm` | `/tr/` |
| `/` | `/tr/` |
| `/hakkimizda.htm` | `/tr/kurumsal/hakkimizda/` |
| `/urunlerimiz.htm` | `/tr/urunler/` |
| `/imalat.htm` | `/tr/kurumsal/uretim/` |
| `/iletisim.htm` | `/tr/iletisim/` |
| `/is.htm` | `/tr/kurumsal/kariyer/` |

### Ürün sayfaları

Eski URL'ler `/plastik/` altında, alt çizgili ve Türkçe karakterleri düşürülmüş. Yeni yapıda kategori kırılımına giriyorlar.

| Eski URL | Yeni URL (önerilen) |
|---|---|
| `/plastik/baskili_takviyeli_cantalar.htm` | `/tr/urunler/alisveris-posetleri/baskili-takviyeli-canta/` |
| `/plastik/baskili_market_cantalari.htm` | `/tr/urunler/alisveris-posetleri/baskili-market-posetleri/` |
| `/plastik/yumusak_sapli_canta.htm` | `/tr/urunler/alisveris-posetleri/yumusak-sapli-canta/` |
| `/plastik/cizgili_takviyeli_canta.htm` | `/tr/urunler/alisveris-posetleri/cizgili-takviyeli-canta/` |
| `/plastik/kargo_posetleri.htm` | `/tr/urunler/kargo-poseti/` |
| `/plastik/vakumlama_posetleri.htm` | `/tr/urunler/gida-ambalajlari/vakumlama-poseti/` |
| `/plastik/kilitli_naylon_jelatin.htm` | `/tr/urunler/gida-ambalajlari/kilitli-naylon-jelatin-torba/` |
| `/plastik/bantli_naylon_jelatin_torba.htm` | `/tr/urunler/gida-ambalajlari/bantli-naylon-jelatin-torba/` |
| `/plastik/sirink_naylon_rulolar.htm` | `/tr/urunler/endustriyel-ambalaj/srink-naylon-rulo/` |
| `/plastik/perfore_elbise_naylonu.htm` | `/tr/urunler/endustriyel-ambalaj/perfore-elbise-naylonu/` |
| `/plastik/kanfetsiyon_tasima_torbasi.htm` | `/tr/urunler/konfeksiyon-ambalajlari/konfeksiyon-tasima-torbasi/` |
| `/plastik/cop_torbalari.htm` | `/tr/urunler/cop-torbalari/` |

> Eski URL'deki `kanfetsiyon` yazım hatası bilinçli olarak korunuyor — yönlendirme kaynağı eski URL'in **gerçek hâli** olmak zorunda.

> Kategori slug'ları anahtar kelime verisiyle kesinleşmeden bu tablo taslaktır. Slug değişirse bu dosya da güncellenmeli — yönlendirme haritasıyla gerçek route'lar birbirinden ayrılırsa 404 üretiriz.

## .htaccess (Apache / cPanel)

Sunucunun Apache olduğu doğrulandıktan sonra `public/.htaccess` içine konur ve build çıktısıyla birlikte yüklenir.

```apache
RewriteEngine On

# HTTPS'e zorla
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]

# www tekilleştirme (tek bir tarafı seç, ikisini birden kullanma)
RewriteCond %{HTTP_HOST} ^aksanplastik\.com$ [NC]
RewriteRule ^(.*)$ https://www.aksanplastik.com/$1 [R=301,L]

# Eski sayfalar
Redirect 301 /index.htm        /tr/
Redirect 301 /hakkimizda.htm   /tr/kurumsal/hakkimizda/
Redirect 301 /urunlerimiz.htm  /tr/urunler/
Redirect 301 /imalat.htm       /tr/kurumsal/uretim/
Redirect 301 /iletisim.htm     /tr/iletisim/
Redirect 301 /is.htm           /tr/kurumsal/kariyer/

# Eski ürün sayfaları
Redirect 301 /plastik/baskili_takviyeli_cantalar.htm    /tr/urunler/alisveris-posetleri/baskili-takviyeli-canta/
Redirect 301 /plastik/baskili_market_cantalari.htm      /tr/urunler/alisveris-posetleri/baskili-market-posetleri/
Redirect 301 /plastik/yumusak_sapli_canta.htm           /tr/urunler/alisveris-posetleri/yumusak-sapli-canta/
Redirect 301 /plastik/cizgili_takviyeli_canta.htm       /tr/urunler/alisveris-posetleri/cizgili-takviyeli-canta/
Redirect 301 /plastik/kargo_posetleri.htm               /tr/urunler/kargo-poseti/
Redirect 301 /plastik/vakumlama_posetleri.htm           /tr/urunler/gida-ambalajlari/vakumlama-poseti/
Redirect 301 /plastik/kilitli_naylon_jelatin.htm        /tr/urunler/gida-ambalajlari/kilitli-naylon-jelatin-torba/
Redirect 301 /plastik/bantli_naylon_jelatin_torba.htm   /tr/urunler/gida-ambalajlari/bantli-naylon-jelatin-torba/
Redirect 301 /plastik/sirink_naylon_rulolar.htm         /tr/urunler/endustriyel-ambalaj/srink-naylon-rulo/
Redirect 301 /plastik/perfore_elbise_naylonu.htm        /tr/urunler/endustriyel-ambalaj/perfore-elbise-naylonu/
Redirect 301 /plastik/kanfetsiyon_tasima_torbasi.htm    /tr/urunler/konfeksiyon-ambalajlari/konfeksiyon-tasima-torbasi/
Redirect 301 /plastik/cop_torbalari.htm                 /tr/urunler/cop-torbalari/

# Kök → /tr/
RedirectMatch 301 ^/$ /tr/

# Kalan eski .htm istekleri ürün hub'ına (ana sayfaya değil — konu yakınlığı korunsun)
RedirectMatch 301 ^/plastik/(.*)$ /tr/urunler/

ErrorDocument 404 /404.html
```

> Sunucu Windows/IIS çıkarsa aynı harita `web.config` içinde `<rewrite><rules>` olarak yazılır. Barındırma tipi doğrulanmadan bu dosya yüklenmemeli.

## Yayın günü sırası

Sıra önemli — yanlış sırada yapılırsa site bir süre çift indekslenir veya erişilemez olur.

1. Yeni siteyi alt dizine/staging'e yükle, `noindex` ile test et.
2. `.htaccess` yönlendirmelerini staging'de doğrula (her satır gerçekten 301 dönüyor mu — `curl -I`).
3. Yayın: yeni dosyalar + `.htaccess` aynı anda kök dizine.
4. `noindex` etiketini kaldır ve build'i tekrar yükle.
5. Search Console'da yeni sitemap'i gönder.
6. Search Console → "URL İnceleme" ile 5–10 eski URL'i tek tek kontrol et.
7. İlk 30 gün "Kapsam" raporunu takip et; 404 çıkan her URL'i haritaya ekle.

## Doğrulama komutu

```bash
for u in /index.htm /urunlerimiz.htm /plastik/kargo_posetleri.htm /hakkimizda.htm; do
  printf '%-45s ' "$u"
  curl -s -o /dev/null -w '%{http_code} -> %{redirect_url}\n' "https://www.aksanplastik.com$u"
done
```

Beklenen: her satırda `301` ve doğru hedef. `200` görürsen yönlendirme çalışmıyor, `302` görürsen kalıcı değil (bağlantı değeri aktarılmaz) — düzelt.
