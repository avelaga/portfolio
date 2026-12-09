'use client';

import ProjectPage from '../components/v3/ProjectPage';
import Button from '../components/v3/Button';
import { Section, TextBeside, BodyText, Lede, Overview } from '../components/v3/ProjectBlocks';
import { EXTERNAL_ARROW } from '../components/v3/arrows';
import SweepDemo from './SweepDemo';
import '../styles/this-site.scss';

// How this site was built (2026-12-06): the craft decisions from V3-ethos.md,
// written up in the same form as the software pages (prose beside screens), each
// framed as a decision and why. Not a home card: linked from the footer and
// About. ALL COPY IS DRAFTED by Claude from the ethos, for Abhi to rewrite in his
// own words. Screens marked `stub` are placeholders until real captures exist.
// The old sites close the page, moved here from the retired /software page.

const Out = ({ href, children }) => (
  <Button href={href} external>{children} <span aria-hidden="true">{EXTERNAL_ARROW}</span></Button>
);

const Links = ({ children }) => <div className="v3-software-links">{children}</div>;

export default function ThisSite() {
  return (
    <ProjectPage
      title="How this site was built"
      backLabel="Home"
      tag="Design and code"
      year="2026"
    >
      {/* Write-up template (2026-12-09): lede, then the intro beside a spec rail */}
      <Section>
        <Lede>The details behind this site, and why each one is the way it is.</Lede>
        <Overview specs={[
          ['Role', 'Design and code'],
          ['Stack', 'Next.js, React, Sass, Lenis, Vercel'],
          ['Versions', <>V1, 2020 (<a href="https://v1.abhi.work" target="_blank" rel="noopener noreferrer">visit {EXTERNAL_ARROW}</a>) · V2, 2023 (<a href="https://v2.abhi.work" target="_blank" rel="noopener noreferrer">visit {EXTERNAL_ARROW}</a>) · V3, 2026</>],
        ]}>
          <BodyText>
            This is the third version of my site. It brings my first site&rsquo;s atmosphere together with my second&rsquo;s discipline: full-screen work that moves, on a quiet grid of type and dotted lines.
          </BodyText>
          <BodyText>
            Below are the details I cared about most, each with the decision behind it.
          </BodyText>
        </Overview>
      </Section>

      <Section id="sweep" title="The hover sweep" role="Interaction" years="2026">
        {/* TextBeside's layout, with the live demo where the screen would be */}
        <div className="v3-block-beside">
          <div className="v3-block-beside-text">
            <BodyText>
              Hovering a project&rsquo;s title sweeps an invert across it, left to right, and eases it back out when you leave. It&rsquo;s the menu hover from my first site, made square and black and white.
            </BodyText>
            <BodyText>
              It started as a CSS transition, and quick hovers looked broken. When a transition is interrupted, the browser shortens the way back in proportion to how far it got, so a bar that had only just started vanished instead of easing out. Now JavaScript drives it: every move starts from wherever the bar is, and leaving always gets its full ease-out, through the Web Animations API.
            </BodyText>
          </div>
          <SweepDemo />
        </div>
      </Section>

      <Section id="stack" title="The card deck" role="Scrolling" years="2026">
        <TextBeside stub="Screen: the card deck mid-scroll, cards receding behind the front one">
          <BodyText>
            The project cards on the home page stack into a deck as you scroll. Each card sticks whole, so you can read all of it, until the next one slides up over it. The cards behind step back one title strip each and shrink a little, so you can see how far back each one is and click any title to bring it to the front.
          </BodyText>
          <BodyText>
            An earlier version stuck only the title bars and trimmed each card&rsquo;s content away as it passed under them, which made the content hard to see. Now a card is covered, never cut.
          </BodyText>
          <BodyText>
            The depth is worked out from the scroll position on every frame, from how far each later card has arrived, so the deck moves exactly with the page and stops the moment it does. An earlier version animated the shrink on its own timer, and it kept moving after the scroll had stopped.
          </BodyText>
        </TextBeside>
      </Section>

      <Section id="back-links" title="Getting back" role="Navigation" years="2026">
        <TextBeside stub="Screen: a project page's back link, stuck under the header">
          <BodyText>
            On my last site, each extra click lost around 60&ndash;70% of visitors. So the home page carries the whole story, and getting back from a project costs nothing.
          </BodyText>
          <BodyText>
            Leaving the home page remembers where you were, and a project page&rsquo;s back link returns you there exactly: to the top if you came from the intro, or to the same place in the stack. If you arrived from a search or a shared link, it lands on that project&rsquo;s card. The link scrolls with the page and then sticks under the header, so on a long gallery it&rsquo;s always one tap away.
          </BodyText>
        </TextBeside>
      </Section>

      <Section id="header" title="The header" role="Navigation" years="2026">
        <TextBeside stub="Screen: the header inverting over a light photo">
          <BodyText>
            The name and the nav stay fixed at the top of every page, with no background. They invert against whatever passes underneath, light over dark and dark over light, using <code>mix-blend-mode: difference</code>.
          </BodyText>
          <BodyText>
            I tried a frosted bar that hid on the way down and came back on the way up. It glitched, and it was one more thing moving on a page that&rsquo;s already full of motion. A header that never moves is one less thing to think about.
          </BodyText>
        </TextBeside>
      </Section>

      <Section id="hero" title="The montage" role="Performance" years="2026">
        <TextBeside stub="Screen: the home montage with its caption">
          <BodyText>
            The montage at the top of the home page is the quickest picture of what I make, so it plays on its own: car-build clips, film photos, my bands on stage, the installation. Phones held upright get their own vertical set, framed for the screen rather than cropped from a wide one.
          </BodyText>
          <BodyText>
            It&rsquo;s also where the site once froze in Safari after a while on the page. Every slide is a full-screen layer, and keeping each one loaded built up GPU memory. Now only the current, next and outgoing slides have their files, and the montage pauses when it&rsquo;s scrolled out of view. Its memory dropped from about 280 MB to about 35 MB.
          </BodyText>
        </TextBeside>
      </Section>

      <Section id="dev-tools" title="Tools that never ship" role="Workflow" years="2026">
        <TextBeside stub="Screen: the hero picker at /dev/hero">
          <BodyText>
            Three small tools help me run the site: one picks and orders the montage, one sets where each card photo crops on phones, and one crops each page&rsquo;s link preview from any photo or video frame on that page.
          </BodyText>
          <BodyText>
            They only exist on my machine. Their routes end in <code>.dev.js</code>, and the Next.js config counts that as a page only when the dev server is running, so they&rsquo;re left out of every production build.
          </BodyText>
        </TextBeside>
      </Section>

      {/* Moved from the retired /software page (2026-12-06), newest first */}
      <Section id="versions" title="Three versions" role="This site" years="2020–now">
        <TextBeside screenshot={{ src: '/images/software/sites/v3.webp', alt: 'The current site: a full-screen montage of car, photo and music work, with one line of text beneath' }}>
          <h3 className="v3-label v3-block-subhead">V3 · 2026</h3>
          <BodyText>
            The one you&rsquo;re on: V1&rsquo;s atmosphere with V2&rsquo;s discipline.
          </BodyText>
        </TextBeside>

        <TextBeside screenshot={{ src: '/images/software/sites/v2.webp', alt: "V2's home page" }}>
          <h3 className="v3-label v3-block-subhead">V2 · 2023</h3>
          <BodyText>
            An experiment in restraint: light, quiet and built on its own type. It&rsquo;s where this site&rsquo;s fonts and dotted lines come from.
          </BodyText>
          <Links><Out href="https://v2.abhi.work">Visit V2</Out></Links>
        </TextBeside>

        <TextBeside recording={{ src: '/images/software/sites/v1-loop.mp4', poster: '/images/software/sites/v1-loop.jpg', label: "V1's home page: a full-screen slideshow of photos advancing on its own, and a bar sweeping behind the menu links on hover" }}>
          <h3 className="v3-label v3-block-subhead">V1 · 2020</h3>
          <BodyText>
            My first site: dark, full-screen work that moved on its own, and a bar that swept behind the menu links. The instincts were right; the details came later.
          </BodyText>
          <Links><Out href="https://v1.abhi.work">Visit V1</Out></Links>
        </TextBeside>
      </Section>
    </ProjectPage>
  );
}
