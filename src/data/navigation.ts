/**
 * Ürün ağacı ve header navigasyonu.
 *
 * Ürün adları eski siteden ve firmadan geldi — uydurma yok. Slug'lar
 * .claude/skills/seo-teknik/references/301-yonlendirme.md içindeki eski site
 * yönlendirmeleriyle birebir eşleşiyor; biri değişirse ikisi birden değişmeli,
 * yoksa eski siteden gelen bağlantılar 404 üretir.
 *
 * Ürün sayfaları yazıldığında bu dosya yerini content collection'a bırakacak;
 * şimdilik tek kaynak burası, çünkü koleksiyonlar henüz boş.
 *
 * ── AĞAÇ KURALI ───────────────────────────────────────────────────────────
 * Bir kategori iki durumda var oluyor:
 *   a) Altında birbirinden ayrı en az iki ürün varsa (Alışveriş, Gıda,
 *      Endüstriyel) — kategori sayfası ürünleri toplar.
 *   b) Ürünün kendisi başlı başına bir arama hedefiyse (kargo poşeti, çöp
 *      torbası, bez çanta, konfeksiyon torbası) — o zaman kategori sayfası
 *      ZATEN ürün sayfasıdır, `products` boş kalır.
 * (b) durumunda alt sayfa açmak aynı içeriği iki URL'e böler: kullanıcı hangi
 * linke basacağını bilemez, Google hangisini sıralayacağını bilemez.
 *
 * Renk ve baskı seçenekleri ayrı ürün DEĞİL: siyah kargo poşeti ile beyaz
 * kargo poşeti aynı üründür, farkı sayfa içinde anlatılır. Her varyanta sayfa
 * açmak birbirinin kopyası ince sayfalar üretir.
 */

export interface NavProduct {
  name: string;
  href: string;
}

export interface NavCategory {
  name: string;
  href: string;
  /** Mega menüde ve kartlarda kategoriyi bir cümleyle tanıtır. */
  blurb: string;
  /** Bkz. yukarıdaki ağaç kuralı — (b) durumunda boş. */
  products: NavProduct[];
}

/**
 * Sıra GEÇİCİ: arama hacmi belirlenince (docs/seo/anahtar-kelime-haritasi.md)
 * en çok aranan kategori başa alınacak.
 */
export const CATEGORIES: NavCategory[] = [
  {
    name: 'Alışveriş Poşetleri',
    href: '/tr/urunler/alisveris-posetleri/',
    blurb: 'Baskılı market ve taşıma çantaları',
    products: [
      { name: 'Baskılı Market Poşetleri', href: '/tr/urunler/alisveris-posetleri/baskili-market-posetleri/' },
      { name: 'Baskılı Takviyeli Çanta', href: '/tr/urunler/alisveris-posetleri/baskili-takviyeli-canta/' },
      { name: 'Yumuşak Saplı Çanta', href: '/tr/urunler/alisveris-posetleri/yumusak-sapli-canta/' },
      { name: 'Çizgili Takviyeli Çanta', href: '/tr/urunler/alisveris-posetleri/cizgili-takviyeli-canta/' },
    ],
  },
  {
    /*
     * Bez çanta plastik değil, dikişli tekstil ürünü — alışveriş poşetlerinin
     * altına konmadı, kendi sayfası var. Sebebi hem malzeme farkı hem arama
     * davranışı: "bez çanta" ve "baskılı bez çanta" kendi başına aranan,
     * poşetten ayrı bir talep.
     *
     * DOĞRULANACAK — ÜRETİM MODELİ: bez çanta ekstrüzyon hattında üretilemez.
     * Firma dikimi kendi mi yapıyor, fasona mı veriyor? Sitenin her yerinde
     * "aracı değiliz, her ürün kendi makinelerimizden çıkıyor" deniyor;
     * cevap "fason" ise bu ürünün sayfasında o cümle kullanılmamalı.
     * Netleşene kadar bez çanta metinlerinde üretim iddiası YOK.
     */
    name: 'Bez Çanta',
    href: '/tr/urunler/bez-canta/',
    blurb: 'Ham ve baskılı bez taşıma çantası',
    products: [],
  },
  {
    name: 'Gıda Ambalajları',
    href: '/tr/urunler/gida-ambalajlari/',
    blurb: 'Vakum, kilitli ve bantlı torbalar',
    products: [
      { name: 'Vakumlama Poşeti', href: '/tr/urunler/gida-ambalajlari/vakumlama-poseti/' },
      { name: 'Kilitli Naylon ve Jelatin Torba', href: '/tr/urunler/gida-ambalajlari/kilitli-naylon-jelatin-torba/' },
      { name: 'Bantlı Naylon ve Jelatin Torba', href: '/tr/urunler/gida-ambalajlari/bantli-naylon-jelatin-torba/' },
    ],
  },
  {
    name: 'Endüstriyel Ambalaj',
    href: '/tr/urunler/endustriyel-ambalaj/',
    blurb: 'Şrink rulo ve elbise naylonu',
    products: [
      { name: 'Şrink Naylon Rulo', href: '/tr/urunler/endustriyel-ambalaj/srink-naylon-rulo/' },
      { name: 'Perfore Elbise Naylonu', href: '/tr/urunler/endustriyel-ambalaj/perfore-elbise-naylonu/' },
    ],
  },
  {
    /*
     * Adı "Kargo ve E-ticaret" idi, slug'ı /kargo-poseti/. Ad ile URL'in
     * ayrışması hem menüde hem arama sonucunda kafa karıştırıyordu; aranan
     * kelime zaten "kargo poşeti". Slug 301 haritasında kayıtlı olduğu için
     * değişmedi, ad ona getirildi. E-ticaret bağlamı tanıtım cümlesinde.
     */
    name: 'Kargo Poşeti',
    href: '/tr/urunler/kargo-poseti/',
    blurb: 'E-ticaret için kilitli, opak poşetler',
    products: [],
  },
  {
    name: 'Konfeksiyon Ambalajları',
    href: '/tr/urunler/konfeksiyon-ambalajlari/',
    blurb: 'Tekstil sevkiyat torbaları',
    products: [
      { name: 'Konfeksiyon Taşıma Torbası', href: '/tr/urunler/konfeksiyon-ambalajlari/konfeksiyon-tasima-torbasi/' },
    ],
  },
  {
    name: 'Çöp Torbaları',
    href: '/tr/urunler/cop-torbalari/',
    blurb: 'Endüstriyel ve evsel ölçüler',
    products: [],
  },
];

export interface NavItem {
  name: string;
  href: string;
  /** Mega menüyü tetikleyen tek öğe — ürünler. */
  mega?: boolean;
  children?: NavProduct[];
}

export const MAIN_NAV: NavItem[] = [
  { name: 'Ürünler', href: '/tr/urunler/', mega: true },
  { name: 'Üretim', href: '/tr/kurumsal/uretim/' },
  {
    name: 'Kurumsal',
    href: '/tr/kurumsal/hakkimizda/',
    /*
     * "Üretim Tesisimiz" bilinçli olarak burada YOK: üst menüdeki "Üretim"
     * öğesiyle birebir aynı URL'e gidiyordu. Aynı menüde aynı sayfaya iki
     * link hem kullanıcıyı hem Google'ı gereksiz yere bölüyor.
     * Üst seviyede duruyor, çünkü üretici olmak firmanın ana ayırt edici
     * özelliği — aracılardan ayrıştığı yer orası.
     */
    children: [
      { name: 'Hakkımızda', href: '/tr/kurumsal/hakkimizda/' },
      { name: 'Kariyer', href: '/tr/kurumsal/kariyer/' },
    ],
  },
  { name: 'Blog', href: '/tr/blog/' },
  { name: 'İletişim', href: '/tr/iletisim/' },
];
