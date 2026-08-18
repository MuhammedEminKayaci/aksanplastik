/**
 * robots.txt dinamik üretiliyor: yayın bayrağıyla aynı yerden yönetilmezse
 * "canlıya noindex ile çıkmak" ya da "staging'i indeksletmek" kaçınılmaz oluyor.
 */
import type { APIRoute } from 'astro';
import { IS_LIVE, SITE_URL } from '../data/site';

export const GET: APIRoute = () => {
  const body = IS_LIVE
    ? `User-agent: *
Allow: /
Disallow: /tesekkurler/

Sitemap: ${SITE_URL}/sitemap-index.xml
`
    : `# Site henüz yayında değil (src/data/site.ts → IS_LIVE)
User-agent: *
Disallow: /
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
