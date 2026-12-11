'use client';

import { useEffect, useState } from 'react';
import FadeInOnLoad from '../FadeInOnLoad';
import { EXTERNAL_ARROW } from './arrows';

// Building blocks for V3 project pages, carrying over V2's music and software
// layouts: sections (optionally titled), a wide 16:9 photo or looping clip, a
// pair of photos side by side, release covers, and YouTube videos (no captions:
// the player shows the video's own title; `title` is for screen readers).

// id: an anchor for links into the page (e.g. /this-site#sweep)
// band: sets the section on a full-width band of the slightly lighter surface
// grey, so a page with a real second chapter reads in two parts (2026-12-09)
export function Section({ id, title, role, years, band, children }) {
  return (
    <section className={`v3-block-section${band ? ' v3-block-section--band' : ''}`} id={id}>
      {title && (
        <header className="v3-block-section-header">
          <h2 className="v3-block-section-title">{title}</h2>
          <div className="v3-row-meta">
            <span>{role}</span>
            {years && <>
              <span className="v3-row-meta-divider" aria-hidden="true">·</span>
              <span>{years}</span>
            </>}
          </div>
        </header>
      )}
      {children}
    </section>
  );
}

// priority: set on the page's first photo (see FadeInOnLoad)
export function WidePhoto({ src, alt, priority }) {
  return <FadeInOnLoad src={src} alt={alt} cls="v3-block-wide" priority={priority} />;
}

// A short looping clip set exactly like a wide photo: same crop, no caption, no
// controls, so it reads as one more image in the sequence (a still frame for
// reduced motion)
export function WideVideo({ src, poster, label }) {
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  return (
    <video
      className="v3-block-wide"
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      autoPlay={!still}
      preload="metadata"
    />
  );
}

// A screen from a piece of software, shown whole (never cropped like WidePhoto)
// with a 1px line around it: a sheet on the dark page, like the resume
export function Screenshot({ src, alt, priority, phoneSrc }) {
  return <FadeInOnLoad src={src} alt={alt} cls="v3-block-screenshot" priority={priority} phoneSrc={phoneSrc} sizes="(max-width: 1440px) 100vw, 1360px" />;
}

// For pages where the words carry the project and the screens back them up
// (software): text on the left, a screen beside it, half and half, the home
// card's layout. The text stays on the left in every row, so it reads straight
// down like one article. Stacks below 900px, text first.
export function TextBeside({ screenshot, recording, stub, children }) {
  return (
    <div className="v3-block-beside">
      <div className="v3-block-beside-text">{children}</div>
      {stub ? <ScreenStub label={stub} /> : recording ? <ScreenRecording {...recording} /> : <Screenshot {...screenshot} />}
    </div>
  );
}

// The opening of a write-up (2026-12-09): one plain sentence at display size,
// saying what the project is. The contrast in size gives a short page a clear
// top level, so it reads as designed rather than sparse. Description, not a tagline
export function Lede({ children }) {
  return <p className="v3-block-lede">{children}</p>;
}

// The prose and the facts in one panel, like a home card: the text at its reading
// width on the left, and a spec rail (role, stack, status, links) filling the
// rest on the right, where an empty margin used to be. `specs` is [label, value]
// pairs; a value can hold links.
export function Overview({ specs, children }) {
  return (
    <div className="v3-overview">
      <div className="v3-overview-text">{children}</div>
      <dl className="v3-spec-rail">
        {specs.map(([label, value, cls]) => (
          <div key={label} className={`v3-spec${cls ? ` ${cls}` : ''}`}>
            <dt className="v3-label">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Close-ups of the parts the text mentions, at a readable size, under the full
// screens: a change of scale, like a photo book's details after its wide shots
export function Details({ items }) {
  return (
    <div className="v3-block-details">
      {items.map((d) => (
        <figure key={d.src} className="v3-detail">
          <FadeInOnLoad src={d.src} alt={d.alt} cls="v3-block-screenshot" sizes="(max-width: 900px) 100vw, 680px" />
          <figcaption className="v3-label">{d.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// A few decisions side by side in one panel, columns divided by the dotted line:
// each a small title and a short paragraph. Prose, not feature tiles (no icons,
// no taglines). Stacks on phones.
export function Decisions({ items }) {
  return (
    <div className="v3-decisions">
      {items.map((d) => (
        <div key={d.title} className="v3-decision">
          {/* A heading, not label caps: the caps are kept for metadata (2026-12-10) */}
          <h3 className="v3-decision-title">{d.title}</h3>
          <p className="v3-block-text">{d.text}</p>
        </div>
      ))}
    </div>
  );
}

// The page's one big image with its facts attached underneath as a strip, like a
// caption plate (design system page, 2026-12-10): one unit, read together, so the
// facts take one row instead of a panel of their own. `facts` is [label, value].
export function Plate({ screenshot, facts }) {
  return (
    <div className="v3-plate">
      <Screenshot {...screenshot} />
      <dl className="v3-facts">
        {facts.map(([label, value]) => (
          <div key={label} className="v3-fact">
            <dt className="v3-label">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Two screens side by side, tops aligned: a wide one taking two thirds and a
// tall one a third, so their shapes balance and neither leaves empty space
// (Pebble, 2026-12-09). Stacks on phones.
export function ScreenPair({ screens }) {
  return (
    <div className="v3-block-screen-pair">
      {screens.map((s) => (s.stub ? <ScreenStub key={s.stub} label={s.stub} /> : <Screenshot key={s.src} {...s} />))}
    </div>
  );
}

// Stand-in for a screen that hasn't been supplied yet: a dotted box the size of
// a screenshot, naming the screen it's waiting for. Remove once the real one is in
export function ScreenStub({ label }) {
  return (
    <div className="v3-block-screenshot v3-block-stub">
      <span className="v3-label">{label}</span>
    </div>
  );
}

// A screen recording set exactly like a Screenshot: muted, looping, no controls,
// for software whose point is how it moves (a still frame for reduced motion)
export function ScreenRecording({ src, poster, label }) {
  const [still, setStill] = useState(false);
  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  return (
    <video
      className="v3-block-screenshot"
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      autoPlay={!still}
      preload="metadata"
    />
  );
}

export function PhotoPair({ photos }) {
  return (
    <div className="v3-block-pair">
      {photos.map((p) => <FadeInOnLoad key={p.src} src={p.src} alt={p.alt} cls="v3-block-pair-img" sizes="(max-width: 600px) 100vw, 50vw" />)}
    </div>
  );
}

export function BodyText({ children }) {
  return <p className="v3-block-text">{children}</p>;
}

export function Releases({ releases }) {
  return (
    <div className="v3-releases">
      {releases.map((r) => (
        <a key={r.title} className="v3-release" href={r.link} target="_blank" rel="noopener noreferrer">
          <FadeInOnLoad src={r.cover} alt={r.alt} cls="v3-release-cover" />
          {/* ↗: opens Spotify or Bandcamp in a new tab */}
          <span className="v3-release-title">{r.title} <span aria-hidden="true">{EXTERNAL_ARROW}</span></span>
          <span className="v3-release-year">{r.year}</span>
        </a>
      ))}
    </div>
  );
}

export function Videos({ videos }) {
  return (
    <div className={`v3-videos${videos.length === 1 ? ' v3-videos--single' : ''}`}>
      {videos.map((v) => (
        <figure key={v.id} className="v3-video">
          <iframe
            loading="lazy"
            src={`https://www.youtube.com/embed/${v.id}`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </figure>
      ))}
    </div>
  );
}
