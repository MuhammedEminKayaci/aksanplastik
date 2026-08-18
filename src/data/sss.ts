/**
 * Sık sorulan sorular.
 *
 * TEK KAYNAK: hem ana sayfadaki görünür bölüm hem FAQPage şeması buradan
 * besleniyor. Google'ın kuralı net — işaretlenen soru sayfada görünür
 * olmalı; ikisi ayrı yerlerde tutulursa er geç ayrışır ve şema ihlale döner.
 *
 * NE YAZILDI: yalnızca doğrulanmış bilgiden çıkan cevaplar.
 *   • özel ölçü        → eski sitede "İstenilen Ölçüde Yapılır" yazıyor
 *   • baskılı üretim   → ürün adlarının yarısı "Baskılı ..." ile başlıyor
 *   • üretim yeri      → firmadan: Bağcılar'daki kendi tesisi
 *   • ürün grupları    → mevcut ürün listesi
 *
 * DOĞRULANACAK — firmadan gelince eklenecek sorular. B2B'de teklif öncesi
 * en çok sorulanlar bunlar; cevapları netleşince SSS'nin değeri katlanır:
 *   • Minimum sipariş adedi nedir? (baskılı / baskısız ayrı olabilir)
 *   • Teslim süresi kaç gün? (aşağıdaki cevap süreyi neye bağlı olduğunu
 *     söylüyor ama gün vermiyor — gerçek aralık gelince değiştirilmeli)
 *   • Numune gönderiyor musunuz? Şartı ne?
 *   • Gıdaya uygunluk belgesi / ISO var mı?
 *   • Ödeme ve sevkiyat şartları
 * Tahminle yazılmadı: SSS'de verilen sözün karşılığı satışta çıkıyor.
 */

export interface SssMaddesi {
  soru: string;
  /** Şemaya da bu metin gidiyor — düz metin, bağlantı içermez. */
  cevap: string;
  /** Cevabın altındaki isteğe bağlı yönlendirme. */
  baglanti?: { metin: string; href: string };
}

export const ANA_SAYFA_SSS: SssMaddesi[] = [
  {
    soru: 'Özel ölçüde üretim yapıyor musunuz?',
    cevap:
      'Evet. En, boy ve kalınlık siparişe göre belirleniyor; standart bir kalıba bağlı değiliz. Listede göremediğiniz bir ambalaj için de ölçü verip teklif isteyebilirsiniz.',
    baglanti: { metin: 'Teklif isteyin', href: '/tr/iletisim/#teklif' },
  },
  {
    soru: 'Logolu, baskılı üretim yapıyor musunuz?',
    cevap:
      'Evet, baskılı ve baskısız üretim yapıyoruz. Logolu market poşetinden baskılı taşıma çantasına kadar ürünlerin çoğu baskıyla üretilebiliyor. Tasarım dosyanız varsa teklif aşamasında konuşuyoruz.',
  },
  {
    soru: 'Hangi ambalajları üretiyorsunuz?',
    cevap:
      'Yedi grupta üretim yapıyoruz: alışveriş poşetleri, bez çanta, gıda ambalajları, endüstriyel ambalaj, kargo poşetleri, konfeksiyon ambalajları ve çöp torbaları.',
    baglanti: { metin: 'Ürün gruplarını görün', href: '/tr/urunler/' },
  },
  {
    soru: 'Ürünler nerede üretiliyor?',
    cevap:
      'Bağcılar, İstanbul’daki kendi tesisimizde. Aracı değiliz; hammaddenin tesise girmesinden sevkiyata kadar bütün adımlar burada geçiyor.',
    baglanti: { metin: 'Üretim tesisimiz', href: '/tr/kurumsal/uretim/' },
  },
  {
    soru: 'Teklif almak için hangi bilgiler gerekiyor?',
    cevap:
      'Ürünün cinsi, en × boy ölçüsü ve tahmini adet yeterli. Baskı olacaksa bunu da belirtmeniz teklifi hızlandırıyor.',
  },
  {
    soru: 'Kullandığım ambalajın ölçüsünü ve mikronunu bilmiyorum, ne yapmalıyım?',
    cevap:
      'Elinizdeki ambalajdan bir numunenin fotoğrafını e-posta ile gönderin ya da telefonla tarif edin; ölçü ve kalınlığı biz çıkarıyoruz.',
    baglanti: { metin: 'İletişim bilgileri', href: '/tr/iletisim/' },
  },
];
