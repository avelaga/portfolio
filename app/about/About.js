'use client';

import Link from 'next/link';
import Header from '../components/v3/Header';
import Footer from '../components/v3/Footer';
import FadeInOnLoad from '../components/FadeInOnLoad';
import { EMAIL } from '../data/v3';
// import { influences } from '../data/v3';  // with the hidden Influences block below

export default function About() {
  return (
    <div className="v3">
      {/* V2's offset grid: three photos and the bio staggered across a 12-column grid */}
      <section className="v3-about">
        <Header active="about" />
        <h1 className="v3-visually-hidden">About Abhi Velaga</h1>
        <div className="v3-about-grid">
          <FadeInOnLoad priority cls="v3-about-live" src="/images/music/indulgent/indulgentlive.webp" alt="Indulgent performing live" />
          <div className="v3-about-bio">
            <p>I'm a creative and software engineer based in Austin, TX.</p>
            <p>I've been making things since I was 15: self-produced albums, fine art photography, interactive LED installations, and most recently a <a href="https://youtube.com/@abhi.velaga" target="_blank" rel="noopener noreferrer">YouTube channel</a> documenting my car build. Whatever the medium, what I care about most is telling stories and making people feel something.</p>
          </div>
          <FadeInOnLoad cls="v3-about-drums" src="/images/home/medrums.webp" alt="Abhi drumming" />
          <FadeInOnLoad cls="v3-about-portrait" src="/images/home/mecrop.webp" alt="Portrait of Abhi" />
          {/* Row 2, beside the portrait and under the bio (2026-12-06): the career,
              then the address. Row 1 is who he is and what he makes;
              row 2 is the work side and how to reach him. Set exactly like the bio.
              Just the address, no form: a form read as a business intake (V3-ethos.md) */}
          <div id="contact" className="v3-about-contact">
            <p>Professionally, I'm a senior frontend engineer at Biorce, <Link href="/biorce-design-system">building our design system</Link> from the ground up. Before that, I built the design system and payment apps at Visa. I studied Computer Science and Studio Art at UT Austin.</p>
            {/* One sentence, so the address answers the question rather than sitting under it */}
            <p>If you&rsquo;d like to work together, email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          </div>
          {/* Influences: hidden for now while deciding whether to keep the idea
          <div className="v3-about-influences">
            <div className="v3-label">Influences</div>
            <ul className="v3-influence-list">
              {influences.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
          */}
        </div>
      </section>

      <Footer />
    </div>
  );
}
