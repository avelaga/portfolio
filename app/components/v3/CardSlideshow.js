'use client';

import { useEffect, useRef, useState } from 'react';
import { srcSetFor } from '../../lib/imageSizes';

// Slower than when a hover started it (1.5 s): motion nobody asked for should
// stay calm enough to read the card beside it
const SLIDE_MS = 2000;
// The beat before the first step, so a fast scroll past doesn't set cards off
const FIRST_STEP_MS = 500;

// One large photo per project card that steps through the project's photos.
// It plays on its own while its card is the front card of the home deck (useDeck
// in Home.js announces which, 2026-12-12), on every device, and rests on its lead
// photo otherwise, so only one card ever moves. Hover keeps only the white edge
// (v3.scss). None of it for reduced motion.
// Each photo is { src, phoneFocus }: phoneFocus is the object-position that
// picks what stays in frame on phones (see cardPhotos in app/data/v3.js).
export default function CardSlideshow({ photos, title }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  // The lead photo loads like any image. The second waits until the card is near
  // the screen, so it's ready by the first step, and the rest until the card
  // first plays: a card scrolled straight past never downloads its slideshow
  const [near, setNear] = useState(false);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = ref.current.closest('.v3-row')?.id;
    const onFront = (e) => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setPlaying(!reduceMotion && e.detail === id);
    };
    window.addEventListener('v3:front-card', onFront);
    return () => window.removeEventListener('v3:front-card', onFront);
  }, []);

  // Coming to the front steps to the second photo almost at once (2026-12-12):
  // waiting a full step first meant many people scrolled past without seeing
  // anything move, so they never learned the card holds more than one photo. The
  // short beat first means a card flicked past in a fast scroll doesn't start
  // (it stops being the front card before the beat ends, which cancels it)
  useEffect(() => {
    if (!playing || photos.length < 2) return;
    const t = setTimeout(() => setActive(1), FIRST_STEP_MS);
    return () => clearTimeout(t);
  }, [playing, photos.length]);

  useEffect(() => {
    // Stopping (another card comes to the front) fades back to the lead, so a
    // card always rests on its chosen photo
    if (!playing) { setActive(0); return; }
    setPlayed(true);
    if (photos.length < 2) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % photos.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [playing, active, photos.length]);

  return (
    <div ref={ref} className="v3-card-slides">
      {photos.map(({ src, phoneFocus, phoneSrc }, i) => {
        if ((i === 1 && !near) || (i > 1 && !played)) return null;
        const img = (
          <img
            key={src}
            src={src}
            srcSet={srcSetFor(src)}
            style={phoneFocus ? { '--phone-focus': phoneFocus } : undefined}
            alt={i === 0 ? title : ''}
            loading="lazy"
            className={i === active ? 'is-active' : undefined}
          />
        );
        // Phones (the 600px breakpoint where cards turn 4:5, v3.scss) get the phone version
        return phoneSrc ? (
          <picture key={src}>
            <source media="(max-width: 600px)" srcSet={srcSetFor(phoneSrc) || phoneSrc} />
            {img}
          </picture>
        ) : img;
      })}
    </div>
  );
}
