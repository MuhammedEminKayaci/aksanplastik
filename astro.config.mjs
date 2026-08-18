// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Sitemap ve canonical URL'ler bu değerden türer. Yanlışsa tüm SEO çıktısı yanlış olur.
  site: 'https://www.aksanplastik.com',

  // Tek bir sayfanın bile bunun dışına çıkması çift indeksleme demek.
  trailingSlash: 'always',

  // Şu an sadece TR dolu; /en/ eklendiğinde hiçbir TR URL'i değişmeyecek.
  i18n: {
    locales: ['tr'],
    defaultLocale: 'tr',
    routing: {
      prefixDefaultLocale: true,
    },
  },

  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'tr',
        locales: { tr: 'tr-TR' },
      },
      // Kök `/` sadece noindex bir yönlendirme yedeği — sitemap'te yeri yok.
      // Form sonrası sayfaları da noindex; sitemap'e noindex sayfa koymak
      // Search Console'da çelişkili sinyal üretir.
      filter: (page) =>
        page !== 'https://www.aksanplastik.com/' &&
        !page.includes('/tesekkurler/') &&
        !page.includes('/basvuru-alindi/'),
    }),
  ],

  // Geliştirme çubuğu kapalı: ekranın altında sürekli çalışan bir katman
  // ve JS yükü ekliyordu, kaydırmada takılma hissinin bir sebebi buydu.
  devToolbar: { enabled: false },

  build: {
    // Paylaşımlı hosting'de klasör/dosya karışıklığını önler.
    format: 'directory',
    inlineStylesheets: 'auto',
  },

  image: {
    // Statik build'de görseller derleme anında AVIF/WebP'ye dönüşür.
    responsiveStyles: true,
  },
});
