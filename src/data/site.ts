/**
 * Firma ve site sabitleri — tek doğru kaynak.
 *
 * Adres/telefon gibi bilgiler footer'da, iletişim sayfasında, JSON-LD'de ve
 * Google İşletme Profili'nde birebir aynı olmalı (NAP tutarlılığı). Bu yüzden
 * hiçbir yerde elle yazılmaz, hep buradan okunur.
 */

/**
 * Site canlıya alındığında `true` yapılacak.
 *
 * `false` iken her sayfaya `noindex` basılır ve robots.txt tüm taramayı kapatır.
 * Yayın günü bunu açmayı unutmak, en pahalı ve en sık yapılan SEO hatasıdır —
 * o yüzden tek bir bayrağa bağladık.
 */
export const IS_LIVE = false;

export const SITE_URL = 'https://www.aksanplastik.com';
export const DEFAULT_LOCALE = 'tr';
export const LOCALES = ['tr'] as const;

export const COMPANY = {
  legalName: 'Aksan Plastik Ambalaj San. ve Tic. Ltd. Şti.',
  shortName: 'Aksan Ambalaj',
  foundingYear: 2001,

  /**
   * Kurucu. Bilgiler eski sitenin "Hakkımızda" sayfasından; orada kendi
   * kaleminden yazılmış bir özgeçmiş var.
   *
   * DOĞRULANACAK: metin ~2009'da yazılmış. Mustafa Paslı'nın hâlâ yönetim
   * kurulu başkanı olup olmadığı firmadan teyit edilmeli — gerçek bir kişiyi
   * güncel olmayan bir unvanla yayınlamak doğru olmaz.
   */
  founder: {
    name: 'Mustafa Paslı',
    title: 'Kurucu',
    birthYear: 1969,
    birthPlace: 'Ilgaz, Çankırı',
  },

  /**
   * Üretim rakamları — firmadan alındı.
   * Ana sayfada da kullanılacak; tek yerden okunuyor ki iki sayfada farklı
   * rakam yazma riski olmasın.
   */
  capacity: {
    monthlyTons: 300,
    employees: 30,
    facilitySqm: 3000,
  },

  /**
   * Adres, firmanın Google İşletme Profili kaydından alındı — NAP tutarlılığı
   * için referans nokta orası olmalı.
   *
   * Eski sitedeki "Evren Mah. Halkalı Cad. Seher Sok. No:22" güncelliğini
   * yitirmiş: Bağcılar'da sokaklar numaralandırılmış (Seher Sok. → 1432. Sok.)
   * ve mahalle 15 Temmuz olmuş. Ticaret sicili kaydı da bunu doğruluyor.
   *
   * FİRMADAN TEYİT ALINMALI — yanlışsa tek satır düzeltmesi, ama site, JSON-LD
   * ve harita birlikte etkilenir.
   */
  address: {
    street: '15 Temmuz Mah. Halkalı Cad. 1432. Sok. No:22',
    district: 'Bağcılar',
    city: 'İstanbul',
    postalCode: '34100',
    country: 'TR',
  },

  phone: '+902126568972',
  phoneDisplay: '0212 656 89 72',
  phoneAlt: '+902125151128',
  phoneAltDisplay: '0212 515 11 28',
  fax: '+902126559923',
  email: 'iletisim@aksanplastik.com',

  /**
   * WhatsApp hattı — uluslararası biçimde, yalnızca rakam (ör. 905XXXXXXXXX).
   *
   * DOĞRULANACAK: firmadan alınacak. Boş kaldığı sürece sağ alttaki WhatsApp
   * butonu sabit hattı kullanıyor (aşağıdaki `whatsappNumarasi`). Sabit hatta
   * WhatsApp Business tanımlı değilse o buton boşa çalışır — numara gelene
   * kadar site YAYINA ÇIKMAMALI ya da buton kapatılmalı.
   */
  whatsapp: '',

  /**
   * Google Haritalar'daki gerçek işletme kaydı (firmadan alındı).
   * `ftid` gömülü haritayı doğrudan bu kayda kilitliyor — adres metnini
   * Google'a arattırmaya gerek kalmıyor, iğne tam yerinde çıkıyor.
   * cid = 0xbb56db5511acb356 (onluk karşılığı aşağıda).
   */
  maps: {
    ftid: '0x14caa50733a40fcb:0xbb56db5511acb356',
    cid: '13499218091504874326',
    /** Firmanın Google Haritalar kaydındaki konumu. */
    lat: 41.0438244,
    lng: 28.8150049,
  },

  // JSON-LD `sameAs` alanı. Gerçek profiller eklenene kadar boş kalır —
  // marka adı üç firma arasında paylaşıldığı için bu alan entity ayrımının
  // en güçlü sinyali. Uydurma link koyma.
  socialProfiles: [] as string[],

  // DOĞRULANACAK: gerçek çalışma saatleri.
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const,
    opens: '08:30',
    closes: '18:00',
  },
} as const;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Mutlak URL üretir. Canonical, OG ve JSON-LD göreli URL kabul etmez. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/**
 * WhatsApp bağlantısı — tek kaynak.
 *
 * Numara `COMPANY.whatsapp` boşken sabit hatta düşüyor; ikisi de tek yerden
 * okunduğu için numara girildiğinde site genelinde tek hamlede değişiyor.
 * Rakam dışındaki her karakter temizleniyor: wa.me yalnızca rakam kabul ediyor.
 */
export const WHATSAPP_HAZIR = COMPANY.whatsapp.trim().length > 0;

export const whatsappNumarasi = (COMPANY.whatsapp || COMPANY.phone).replace(/\D/g, '');

/** Sohbet açılırken kutuya düşen ilk mesaj — kullanıcı yazmadan konu belli. */
export const whatsappBaglantisi = (
  mesaj = 'Merhaba, ambalaj için teklif almak istiyorum.'
) => `https://wa.me/${whatsappNumarasi}?text=${encodeURIComponent(mesaj)}`;
