'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { saveHomeSpot, takeReturnSpot } from './lib/homeReturn';
import { scrollToY } from './lib/scroll';
import Header from './components/v3/Header';
import Footer from './components/v3/Footer';
import HeroSlideshow from './components/v3/HeroSlideshow';
import ProjectRow from './components/v3/ProjectRow';
import { heroSlides, heroSlidesMobile, projects } from './data/v3';

// The card stack is a deck of whole cards (2026-12-06). Every card sticks at the
// same spot, fully visible while it's read; the next card slides up over it, and
// the cards behind step up and back, each showing only its title strip, a little
// smaller the farther back it is (4% a step), so the stack reads as a deck going
// back in space. Past the deck's slots a card fades out under the header.
// Driven from the scroll position: each card's depth is how far the cards after
// it have arrived, so the deck moves continuously with the scroll, not in jumps.
function useDeck(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const rows = [...section.querySelectorAll('.v3-row')];
    // Position on the page without transforms (sticky offsets included)
    const pageTop = (el) => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };

    // The card in front, announced to the card slideshows (CardSlideshow.js), which
    // play only on that card. Sent only when it changes
    let lastFront;
    const announceFront = (id) => {
      if (id === lastFront) return;
      lastFront = id;
      window.dispatchEvent(new CustomEvent('v3:front-card', { detail: id }));
    };

    const update = () => {
      const css = getComputedStyle(section);
      const slots = parseInt(css.getPropertyValue('--deck-slots'), 10) || 3;
      const top = parseFloat(getComputedStyle(rows[0]).top) || 0;
      const step = rows[0].querySelector('.v3-row-header').offsetHeight;
      const gap = parseFloat(getComputedStyle(rows[0]).marginBottom) || 0;
      const scroll = window.scrollY;
      // How far card j has slid over the card before it: 0 below it, 1 once stuck
      const arrived = rows.map((row, j) => {
        if (j === 0) return 0;
        const travel = rows[j - 1].offsetHeight + gap;
        return Math.min(1, Math.max(0, (top + travel - (pageTop(row) - scroll)) / travel));
      });
      // At the very bottom the page scrolls past the last card's arrival to show
      // the footer. Sticky cards can't leave their section, so its bottom edge then
      // pushes each card up, by an amount that depends on the card's height. Cards
      // differ in height on phones, so the last one rose over the strips behind it
      // (2026-12-12). Measure each card's push and make up the difference, so the
      // deck rises as one
      const holder = rows[0].parentElement;
      const contentBottom = holder.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(holder).paddingBottom) || 0);
      const pushed = rows.map((row) => Math.max(0, top + row.offsetHeight + gap - contentBottom));
      const deckPush = Math.max(...pushed);

      let depth = 0;
      for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i];
        const lift = deckPush - pushed[i];
        if (depth > 0.001) {
          // Each card behind is 4% smaller than the one in front, so its title strip
          // is that much shorter too: rise by the sum of the shrunk strips
          // (d - 0.02·d·(d+1) strips), or the photo beneath peeks out under it
          const d = Math.min(depth, slots + 1);
          row.style.transform = `translateY(${-(d - 0.02 * d * (d + 1)) * step - lift}px) scale(${Math.max(0.8, 1 - depth * 0.04)})`;
          row.style.opacity = String(Math.min(1, Math.max(0, slots + 1 - depth)));
        } else {
          row.style.transform = lift > 0.5 ? `translateY(${-lift}px)` : '';
          row.style.opacity = '';
        }
        // Only the front card's title stays bright
        row.classList.toggle('is-stacked', depth >= 0.5);
        depth += arrived[i];
      }

      // The front card is the last one at least halfway over the card before it.
      // It counts only while at least half its photo is on screen (not yet while
      // the hero fills the window, nor once the footer has pushed it off)
      let front = 0;
      for (let j = rows.length - 1; j > 0; j--) {
        if (arrived[j] >= 0.5) { front = j; break; }
      }
      const media = rows[front].querySelector('.v3-card-slides');
      let frontId = null;
      if (media) {
        const r = media.getBoundingClientRect();
        const seen = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
        if (seen >= r.height / 2) frontId = rows[front].id;
      }
      announceFront(frontId);
    };

    // The page must scroll far enough for the last card to arrive all the way, or
    // the deck rests half-transitioned at the bottom. Usually it already does; on
    // some window sizes it falls a little short, so add exactly the missing room
    // after the last card (never more, which would read as a pause before the footer)
    const runout = section.querySelector('.v3-deck-runout');
    const fitRunout = () => {
      runout.style.height = '0px';
      const last = rows[rows.length - 1];
      section.classList.add('is-measuring');
      const arrive = pageTop(last) - (parseFloat(getComputedStyle(last).top) || 0);
      section.classList.remove('is-measuring');
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      runout.style.height = `${Math.max(0, Math.ceil(arrive - maxScroll))}px`;
    };

    const relayout = () => { fitRunout(); update(); };
    relayout();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', relayout);
    // Card heights change as photos load, which moves every arrival point
    const observer = new ResizeObserver(relayout);
    observer.observe(section);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', relayout);
      observer.disconnect();
      announceFront(null);
      runout.style.height = '';
      rows.forEach((row) => { row.style.transform = ''; row.style.opacity = ''; });
    };
  }, [sectionRef]);
}

// Scroll so card i is the front card of the deck: its place in the page (measured
// unstuck) lined up with where cards stick
function scrollToRow(section, index, immediate = false) {
  const row = section.querySelectorAll('.v3-row')[index];
  const top = parseFloat(getComputedStyle(row).top) || 0;
  section.classList.add('is-measuring');
  const y = row.getBoundingClientRect().top + window.scrollY;
  section.classList.remove('is-measuring');
  scrollToY(y - top, immediate);
}

export default function Home() {
  const featuredRef = useRef(null);
  useDeck(featuredRef);

  // Leaving for another page: remember where on the home page the visitor was
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.origin !== window.location.origin || a.pathname === '/') return;
      const hero = document.querySelector('.v3-hero--home');
      saveHomeSpot(window.scrollY, window.scrollY < hero.offsetHeight / 2);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Coming back via a project page's back link: return to exactly where they were.
  // Without a saved spot (e.g. they arrived on the project page directly), land on
  // that project's card from the /#project-id link. Deferred so it runs after the
  // layout's scroll-to-top on navigation.
  useEffect(() => {
    // The one-use flag is read inside the timer: React's dev mode runs effects
    // twice and cancels the first run, so reading it here would spend it early
    const timer = setTimeout(() => {
      const spot = takeReturnSpot();
      const index = projects.findIndex((p) => p.id === window.location.hash.slice(1));
      if (spot) scrollToY(spot.y, true);
      else if (index >= 0) scrollToRow(featuredRef.current, index, true);
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    console.log(" _____                                   \r\n|_   _|                                  \r\n  | |                                    \r\n  | |                                    \r\n _| |_                                   \r\n \\___\/                                   \r\n                                         \r\n                                         \r\n                                         \r\n                                         \r\n ___  ___  ___                           \r\n\/ __|\/ _ \\\/ _ \\                          \r\n\\__ \\  __\/  __\/                          \r\n|___\/\\___|\\___|                          \r\n                                         \r\n                                         \r\n                                         \r\n                                         \r\n _   _  ___  _   _                       \r\n| | | |\/ _ \\| | | |                      \r\n| |_| | (_) | |_| |                      \r\n \\__, |\\___\/ \\__,_|                      \r\n  __\/ |                                  \r\n |___\/                                   \r\n                      _    _             \r\n                     | |  (_)            \r\n ___ _ __   ___  __ _| | ___ _ __   __ _ \r\n\/ __| \'_ \\ \/ _ \\\/ _` | |\/ \/ | \'_ \\ \/ _` |\r\n\\__ \\ | | |  __\/ (_| |   <| | | | | (_| |\r\n|___\/_| |_|\\___|\\__,_|_|\\_\\_|_| |_|\\__, |\r\n                                    __\/ |\r\n                                   |___\/ \r\n _                                       \r\n(_)                                      \r\n _ _ __                                  \r\n| | \'_ \\                                 \r\n| | | | |                                \r\n|_|_| |_|                                \r\n                                         \r\n                                         \r\n _   _                                   \r\n| | | |                                  \r\n| |_| |__   ___                          \r\n| __| \'_ \\ \/ _ \\                         \r\n| |_| | | |  __\/                         \r\n \\__|_| |_|\\___|                         \r\n                                         \r\n                                         \r\n                           _             \r\n                          | |            \r\n  ___ ___  _ __  ___  ___ | | ___        \r\n \/ __\/ _ \\| \'_ \\\/ __|\/ _ \\| |\/ _ \\       \r\n| (_| (_) | | | \\__ \\ (_) | |  __\/       \r\n \\___\\___\/|_| |_|___\/\\___\/|_|\\___|       \r\n                                         \r\n                                         \r\n  ______                                 \r\n _|  _  \\                                \r\n(_) | | |                                \r\n  | | | |                                \r\n _| |\/ \/                                 \r\n(_)___\/                                  \r\n                                         \r\n                                         ");
  }, []);

  return (
    <div className="v3">
      <section className="v3-hero v3-hero--home">
        <HeroSlideshow slides={heroSlides} phoneSlides={heroSlidesMobile} />
        <div className="v3-scrim" />
        <Header />
      </section>

      {/* The montage speaks for itself; one plain sentence waits beneath it. The name
          stays small in the nav, the way artists' sites do it (see V3-ethos.md) */}
      <section className="v3-section v3-home-intro">
        <h1 className="v3-visually-hidden">Abhi Velaga</h1>
        <p className="v3-intro-line v3-intro-links">
          {/* 2026-12-06: leads with the job he's looking for, then the practice it comes from (V3-ethos.md) */}
          I'm a <Link href="/resume">design engineer</Link>, building interfaces and design systems in Austin,&nbsp;TX. I&nbsp;also make <Link href="/music/indulgent">albums</Link> and <Link href="/portfolio">photographs</Link>, and lately I'm documenting my car build on <a href="https://www.youtube.com/@abhi.velaga/" target="_blank" rel="noopener noreferrer">YouTube</a>.
        </p>
      </section>

      <section ref={featuredRef} className="v3-section v3-featured">
        <div className="v3-section-header">
          <h2 className="v3-label">Portfolio</h2>
        </div>
        {projects.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            imageSide={i % 2 === 0 ? 'left' : 'right'}
            onSelect={() => scrollToRow(featuredRef.current, i)}
          />
        ))}
        {/* Just enough room for the last card to settle fully in front: zero on most
            screens (useDeck sets the height), so there's no pause before the footer */}
        <div className="v3-deck-runout" aria-hidden="true" />
      </section>

      <Footer />
    </div>
  );
}
