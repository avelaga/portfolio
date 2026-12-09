// /robots.txt: everything public may be crawled; /api is the cart and other server
// routes, not pages. Points crawlers at the sitemap.
import { SITE_URL } from './lib/meta';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
