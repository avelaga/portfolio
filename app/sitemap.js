// /sitemap.xml: the pages search engines should find. Pebble and Spool are left
// out on purpose (unlinked since their cards went straight to GitHub), as are the
// local-only /dev tools. Add new public pages here.
import { SITE_URL } from './lib/meta';
import { getProducts } from './lib/fourthwall';

const PAGES = [
  '',
  '/about',
  '/resume',
  '/portfolio',
  '/portraits',
  '/editorial',
  '/music/indulgent',
  '/music/drumming',
  '/the-world-misses-you',
  '/uservoid',
  '/miamivice',
  '/biorce-design-system',
  '/this-site',
  '/hi',
  '/merch',
];

export default async function sitemap() {
  // getProducts returns [] if the shop can't be reached, so the sitemap still builds
  const products = await getProducts();
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...products.map((p) => ({ url: `${SITE_URL}/merch/${p.slug}` })),
  ];
}
