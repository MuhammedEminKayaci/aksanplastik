/**
 * JSON-LD üreticileri. Şablonların anlatımı ve kuralları:
 * .claude/skills/seo-teknik/references/jsonld-sablonlari.md
 *
 * Buradaki hiçbir fonksiyon veri uydurmaz — eksik alan varsa çıktıdan düşer.
 * Sahte fiyat / sahte yorum işaretlemesi Google'ın manuel işlem uyguladığı
 * ihlallerden, o yüzden opsiyonel alanlar bilinçli olarak `undefined` bırakılıyor.
 */
import { COMPANY, ORG_ID, WEBSITE_ID, SITE_URL, absoluteUrl } from '../data/site';

type Json = Record<string, unknown>;

/** undefined/boş alanları temizler — schema'da boş alan bırakmak hatadan sayılıyor. */
function clean<T extends Json>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))
  ) as T;
}

const postalAddress = () =>
  clean({
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.district,
    addressRegion: COMPANY.address.city,
    postalCode: COMPANY.address.postalCode || undefined,
    addressCountry: COMPANY.address.country,
  });

export function organization(): Json {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: COMPANY.legalName,
    alternateName: COMPANY.shortName,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/logo.png'),
    },
    // EKLENECEK (ana sayfa yapılırken): `image` alanına bina fotoğrafı.
    // `src/assets/tesis/aksan-plaza-bagcilar-giris.png` var; şema mutlak URL
    // istediği için ana sayfada getImage() ile üretilip buraya parametre
    // olarak geçilmeli. Gerçek bir adresin fotoğrafı, Google'ın işletmeyi
    // varlık olarak tanımasında logodan daha güçlü sinyal.
    foundingDate: String(COMPANY.foundingYear),
    // Kurucu, Google için güçlü bir "gerçek işletme" sinyali (E-E-A-T).
    founder: { '@type': 'Person', name: COMPANY.founder.name },
    address: postalAddress(),
    email: COMPANY.email,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: COMPANY.phone,
      contactType: 'sales',
      areaServed: 'TR',
      availableLanguage: ['Turkish'],
    },
    sameAs: COMPANY.socialProfiles,
  });
}

export function website(): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: COMPANY.shortName,
    publisher: { '@id': ORG_ID },
    inLanguage: 'tr-TR',
  };
}

/** Kurumsal tanıtım sayfaları için. Organization'a bağlanır. */
export function aboutPage(path: string, name: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name,
    url: absoluteUrl(path),
    mainEntity: { '@id': ORG_ID },
    inLanguage: 'tr-TR',
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** Sayfadaki görsel breadcrumb ile birebir aynı olmalı. */
export function breadcrumb(crumbs: Crumb[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export interface ProductInput {
  name: string;
  description: string;
  path: string;
  images?: string[];
  material?: string;
  category?: string;
  /** Teknik tablodaki satırlar — ölçü, mikron, minimum sipariş vb. */
  specs?: { name: string; value: string }[];
}

export function product(p: ProductInput): Json {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    url: absoluteUrl(p.path),
    image: (p.images ?? []).map(absoluteUrl),
    brand: { '@type': 'Brand', name: COMPANY.shortName },
    manufacturer: { '@id': ORG_ID },
    material: p.material,
    category: p.category,
    additionalProperty: (p.specs ?? []).map((s) => ({
      '@type': 'PropertyValue',
      name: s.name,
      value: s.value,
    })),
    // `offers` bilinçli olarak yok: teklif usulü çalışıyoruz, yayınlanmış fiyat
    // yok. price:"0" yazmak Google'da "ücretsiz" görünümü üretebiliyor.
  });
}

export interface Faq {
  question: string;
  answer: string;
}

/** Sorular sayfada GÖRÜNÜR olmalı — görünmeyen SSS'yi işaretlemek ihlal. */
export function faqPage(items: Faq[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export interface ArticleInput {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  /** Gerçek bir kişi adı — "Admin" E-E-A-T sinyalini zayıflatır. */
  author: string;
  /**
   * Yazar kişi mi kurum mu?
   * Kişi adı her zaman daha güçlü sinyal; ama firmadan gerçek bir ad gelene
   * kadar kurumu Person olarak işaretlemek yanlış veri olur — bu yüzden
   * seçenek var, varsayılan Person.
   */
  authorType?: 'Person' | 'Organization';
  image?: string;
}

export function article(a: ArticleInput): Json {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.headline.slice(0, 110),
    description: a.description,
    image: a.image ? [absoluteUrl(a.image)] : undefined,
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    author: { '@type': a.authorType ?? 'Person', name: a.author },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: absoluteUrl(a.path),
    inLanguage: 'tr-TR',
  });
}

export function localBusiness(): Json {
  return clean({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': absoluteUrl('/tr/iletisim/') + '#localbusiness',
    name: COMPANY.legalName,
    url: absoluteUrl('/tr/iletisim/'),
    telephone: COMPANY.phone,
    faxNumber: COMPANY.fax,
    email: COMPANY.email,
    address: postalAddress(),
    parentOrganization: { '@id': ORG_ID },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...COMPANY.openingHours.days],
        opens: COMPANY.openingHours.opens,
        closes: COMPANY.openingHours.closes,
      },
    ],
    // Koordinatlar firmanın Google Haritalar kaydından geliyor.
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY.maps.lat,
      longitude: COMPANY.maps.lng,
    },
    hasMap: `https://maps.google.com/maps?cid=${COMPANY.maps.cid}`,
  });
}
