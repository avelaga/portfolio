'use client';

import './globals.scss';
import './styles/photos.scss';
import './styles/v3.scss';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import Script from 'next/script';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const lenisRef = useRef(null);
  const sketchRef = useRef(null);
  const dotColorRef = useRef('rgba(0, 0, 0, 0.196)');
  // The page GA last counted. The first page is counted by the config call in
  // <head>; in-site navigation is counted here. (Calling config again, as this did
  // from 2026-03-01 to 2026-12-09, sends nothing: GA4 ignores a repeated config, so
  // only the first page of each visit was recorded.) The ref also keeps React's
  // doubled dev effects from counting a page twice.
  const trackedPathRef = useRef(pathname);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    let titleTimer;
    if (pathname !== trackedPathRef.current) {
      trackedPathRef.current = pathname;
      // A moment's wait, so the new page's <title> is in place
      titleTimer = setTimeout(() => {
        window.gtag?.('event', 'page_view', {
          page_location: window.location.href,
          page_title: document.title,
        });
      }, 100);
    }
    // Dot color is themed per page (--grid-dot): black on V2's white pages, light on V3's dark ones
    const frame = requestAnimationFrame(() => {
      const color = getComputedStyle(document.body).getPropertyValue('--grid-dot').trim();
      if (color) dotColorRef.current = color;
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(titleTimer);
    };
  }, [pathname]);

  useEffect(() => {
    const lenis = new Lenis();
    lenisRef.current = lenis;
    // Exposed so pages can run eased scrolls through the same smooth scroller
    window.lenis = lenis;
    // The loop is cancelled on cleanup: otherwise a torn-down instance keeps
    // running alongside its replacement (React's dev mode sets effects up twice,
    // and every hot reload of this file adds another)
    let frame;
    function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
      window.lenis = undefined;
    };
  }, []);

  useEffect(() => {
    const container = sketchRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // Perlin noise implementation
    const perm = new Uint8Array(512);
    const grad3 = [
      [1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],
      [1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],
      [0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1],
    ];
    for (let i = 0; i < 256; i++) perm[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];

    function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
    function lerp(a, b, t) { return a + t * (b - a); }
    function dot3(g, x, y, z) { return g[0] * x + g[1] * y + g[2] * z; }

    function noise3d(x, y, z) {
      const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
      x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
      const u = fade(x), v = fade(y), w = fade(z);
      const A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z;
      const B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z;
      return (lerp(
        lerp(lerp(dot3(grad3[perm[AA] % 12], x, y, z), dot3(grad3[perm[BA] % 12], x - 1, y, z), u),
             lerp(dot3(grad3[perm[AB] % 12], x, y - 1, z), dot3(grad3[perm[BB] % 12], x - 1, y - 1, z), u), v),
        lerp(lerp(dot3(grad3[perm[AA + 1] % 12], x, y, z - 1), dot3(grad3[perm[BA + 1] % 12], x - 1, y, z - 1), u),
             lerp(dot3(grad3[perm[AB + 1] % 12], x, y - 1, z - 1), dot3(grad3[perm[BB + 1] % 12], x - 1, y - 1, z - 1), u), v), w)
        + 1) / 2;
    }

    const spacing = 30;
    const margin = 30;
    let t = 0;
    let animId;
    let lastTime = 0;
    const interval = 1000 / 30;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Where the grid can be seen from: below the home montage, which covers the
    // top of the screen (it's opaque). Rows above that are skipped. The open
    // phone menu lifts the grid over everything, so then it's drawn in full.
    function visibleFrom() {
      if (document.documentElement.classList.contains('v3-menu-grid')) return 0;
      const hero = document.querySelector('.v3-hero--home');
      return hero ? Math.max(0, hero.getBoundingClientRect().bottom) : 0;
    }

    function draw(now) {
      animId = requestAnimationFrame(draw);
      if (document.hidden || now - lastTime < interval) return;
      lastTime = now;
      // Transparent, so each page's own background shows through
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = dotColorRef.current;
      // Dots hang up to ~30px below their row, so start one row early
      const fromY = visibleFrom() - spacing;
      for (let y = margin; y <= canvas.height - margin; y += spacing) {
        if (y < fromY) continue;
        for (let x = margin; x <= canvas.width - margin; x += spacing) {
          const n = noise3d(x * 0.01, y * 0.01, t);
          const dotSize = n * 31 - 1;
          const r = dotSize / 10;
          if (r > 0) {
            ctx.beginPath();
            ctx.arc(x, y + dotSize, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      t += 0.01;
    }
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.remove();
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* New file names when the icon changes: /images is cached for a week */}
        <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png" />
        {/* The name in the nav is the first text on every page */}
        <link rel="preload" href="/fonts/Basteleur-Moonlight.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/Berthold-Akzidenz-Grotesk-BE-Li.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/NimbusSanL-Bol.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="twitter:card" content="summary_large_image" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XGMDCDEFQ3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag() { dataLayer.push(arguments); }

            // Not counted: anywhere but the live domain (localhost, Vercel previews),
            // automated browsers that say so, and any browser that has visited a page
            // with ?notrack (undo with ?track)
            (function () {
              var off = !/(^|\\.)abhi\\.work$/.test(location.hostname) || navigator.webdriver;
              try {
                var q = new URLSearchParams(location.search);
                if (q.has('notrack')) localStorage.setItem('notrack', '1');
                if (q.has('track')) localStorage.removeItem('notrack');
                if (localStorage.getItem('notrack') === '1') off = true;
              } catch (e) {}
              if (off) window['ga-disable-G-XGMDCDEFQ3'] = true;
            })();

            gtag('js', new Date());
            gtag('config', 'G-XGMDCDEFQ3');

            // Clicks that page views can't show: emailing, the resume PDF, checkout,
            // and links off the site. Captured before the page unloads (beacon).
            function trackLink(e) {
              var a = e.target.closest && e.target.closest('a[href]');
              if (!a) return;
              var url;
              try { url = new URL(a.href, location.href); } catch (err) { return; }
              var params = {
                link_url: url.href,
                link_text: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 100),
                transport_type: 'beacon'
              };
              if (url.protocol === 'mailto:') gtag('event', 'contact_click', params);
              else if (/\\.pdf$/i.test(url.pathname)) gtag('event', 'resume_download', params);
              else if (url.hostname === location.hostname) return;
              else if (url.pathname.indexOf('/cart/checkout') === 0) gtag('event', 'begin_checkout', params);
              else { params.link_domain = url.hostname; gtag('event', 'outbound_click', params); }
            }
            document.addEventListener('click', trackLink, true);
            document.addEventListener('auxclick', trackLink, true);
          `}
        </Script>
      </head>
      <body>
        <div ref={sketchRef} className="v3-grid" style={{ position: 'fixed', top: 0, left: 0, zIndex: -1, animation: 'appear 2.5s forwards' }} />
        {children}
      </body>
    </html>
  );
}
