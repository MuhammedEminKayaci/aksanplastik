/**
 * Blog kapakları — hangi yazıya hangi desen.
 *
 * Kapaklar fotoğraf değil, çizim: gerekçesi
 * `src/components/blog/BlogKapak.astro` dosyasının başında yazılı.
 *
 * Desenler yazının konusunu anlatıyor:
 *   mikron → filmin kesiti ve kalınlık ölçüsü
 *   olcu   → poşetin teknik resmi, en × boy ölçü çizgileri
 *   baski  → üst üste binen renk plakaları ve register hedefi
 *   srink  → kutuları saran film ve içe dönük büzüşme okları
 */
export type KapakDeseni = 'mikron' | 'olcu' | 'baski' | 'srink';

export const BLOG_KAPAKLARI: Record<string, KapakDeseni> = {
  'kargo-poseti-mikron-secimi': 'mikron',
  'poset-olcusu-nasil-alinir': 'olcu',
  'baskili-poset-siparisi': 'baski',
  'srink-naylon-nedir': 'srink',
};
