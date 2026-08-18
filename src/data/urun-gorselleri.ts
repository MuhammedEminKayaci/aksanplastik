/**
 * Ürün fotoğrafları — hangi sayfa hangi kareleri kullanıyor.
 *
 * Kaynak: firmanın gönderdiği stüdyo çekimleri (1448×1086, beyaz zemin,
 * tutarlı ışık ve açı). Her ürünün ilk karesi ana kare — kartlarda ve
 * listelerde o görünüyor, kalanlar ürün sayfasındaki galeri.
 *
 * Görsellerdeki VELORA, MONARCHE, MARKET gibi markalar BASKI ÖRNEĞİDİR,
 * gerçek müşteri değil. Site metninde "müşterilerimiz" diye sunulamaz.
 * Aynı şekilde yeşil market poşetindeki "geri dönüştürülebilir / daha az
 * plastik" ifadeleri baskı tasarımının parçası; firmanın taahhüdü olarak
 * siteye taşınmadı (doğrulanmadı).
 *
 * DOĞRULANACAK — fotoğrafı olmayan ürünler aşağıda yok; onlar yer tutucu
 * gösteriyor (bkz. UrunGorseli.astro). Aynı stüdyo düzeninde çekilmeleri
 * gerekiyor ki ürün sayfaları tek elden çıkmış görünsün:
 *   • Vakumlama Poşeti
 *   • Kilitli Naylon ve Jelatin Torba
 *   • Bantlı Naylon ve Jelatin Torba
 *   • Şrink Naylon Rulo
 *   • Perfore Elbise Naylonu
 *   • Konfeksiyon Taşıma Torbası
 *   • Çöp Torbaları
 */

import bmp1 from '../assets/urunler/baskili-market-posetleri-1.png';
import bmp2 from '../assets/urunler/baskili-market-posetleri-2.png';
import bmp3 from '../assets/urunler/baskili-market-posetleri-3.png';

import btc1 from '../assets/urunler/baskili-takviyeli-canta-1.png';
import btc2 from '../assets/urunler/baskili-takviyeli-canta-2.png';
import btc3 from '../assets/urunler/baskili-takviyeli-canta-3.png';

import ysc1 from '../assets/urunler/yumusak-sapli-canta-1.png';
import ysc2 from '../assets/urunler/yumusak-sapli-canta-2.png';
import ysc3 from '../assets/urunler/yumusak-sapli-canta-3.png';

import ctc1 from '../assets/urunler/cizgili-takviyeli-canta-1.png';
import ctc2 from '../assets/urunler/cizgili-takviyeli-canta-2.png';

import kp1 from '../assets/urunler/kargo-poseti-1.png';
import kp2 from '../assets/urunler/kargo-poseti-2.png';
import kp3 from '../assets/urunler/kargo-poseti-3.png';
import kp4 from '../assets/urunler/kargo-poseti-4.png';

import bc1 from '../assets/urunler/bez-canta-1.png';
import bc2 from '../assets/urunler/bez-canta-2.png';
import bc3 from '../assets/urunler/bez-canta-3.png';

export interface UrunKaresi {
  src: ImageMetadata;
  alt: string;
}

/** Anahtar = sayfanın yolu (navigation.ts'teki href). */
export const URUN_GORSELLERI: Record<string, UrunKaresi[]> = {
  '/tr/urunler/alisveris-posetleri/baskili-market-posetleri/': [
    { src: bmp1, alt: 'Aksan Plastik Ambalaj logolu baskılı beyaz market poşeti' },
    { src: bmp2, alt: 'Yeşil çevre temalı baskılı market poşeti örneği' },
    { src: bmp3, alt: 'Mavi ve kırmızı desenli market poşeti baskı örneği' },
  ],
  '/tr/urunler/alisveris-posetleri/baskili-takviyeli-canta/': [
    { src: btc1, alt: 'Aksan Plastik Ambalaj logolu baskılı takviyeli çanta' },
    { src: btc2, alt: 'Siyah ve altın baskılı takviyeli çanta örneği' },
    { src: btc3, alt: 'Bordo ve altın baskılı takviyeli çanta örneği' },
  ],
  '/tr/urunler/alisveris-posetleri/yumusak-sapli-canta/': [
    { src: ysc1, alt: 'Aksan Plastik Ambalaj logolu yumuşak saplı çanta' },
    { src: ysc2, alt: 'Bordo ve altın baskılı yumuşak saplı çanta örneği' },
    { src: ysc3, alt: 'Siyah ve altın baskılı yumuşak saplı çanta örneği' },
  ],
  '/tr/urunler/alisveris-posetleri/cizgili-takviyeli-canta/': [
    { src: ctc1, alt: 'Kırmızı beyaz çizgili takviyeli çanta' },
    { src: ctc2, alt: 'Siyah ve hardal çizgili takviyeli çanta' },
  ],
  '/tr/urunler/kargo-poseti/': [
    { src: kp1, alt: 'Gönderici ve alıcı alanı baskılı Aksan kargo poşeti' },
    { src: kp2, alt: 'Siyah opak kargo poşeti' },
    { src: kp3, alt: 'Gri opak kargo poşeti' },
    { src: kp4, alt: 'Beyaz opak kargo poşeti' },
  ],
  '/tr/urunler/bez-canta/': [
    { src: bc1, alt: 'Aksan Plastik Ambalaj logolu baskılı ham bez çanta' },
    { src: bc2, alt: 'Ham renkli baskısız bez çanta' },
    { src: bc3, alt: 'Siyah bez çanta' },
  ],
};

/**
 * Kategori kartlarında hangi kare görünecek.
 * Alt ürünü olan kategoriler için o kategoriyi en iyi anlatan ürünün karesi;
 * ürünün kendisi olan kategorilerde zaten kendi karesi.
 */
export const KATEGORI_GORSELI: Record<string, string> = {
  '/tr/urunler/alisveris-posetleri/': '/tr/urunler/alisveris-posetleri/baskili-market-posetleri/',
  '/tr/urunler/bez-canta/': '/tr/urunler/bez-canta/',
  '/tr/urunler/kargo-poseti/': '/tr/urunler/kargo-poseti/',
};

/** Bir sayfanın ana karesi — yoksa yer tutucu gösterilecek. */
export function anaKare(href: string): UrunKaresi | undefined {
  const hedef = KATEGORI_GORSELI[href] ?? href;
  return URUN_GORSELLERI[hedef]?.[0];
}
