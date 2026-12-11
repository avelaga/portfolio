'use client';

import ProjectPage from '../components/v3/ProjectPage';
import { Section, BodyText, Lede, Screenshot, ScreenRecording } from '../components/v3/ProjectBlocks';
import { EXTERNAL_ARROW } from '../components/v3/arrows';

// This site (cut down 2026-12-09): a couple of lines on this version, then the
// two earlier ones. Each version is one link: its screen, with "Visit V2" and
// its year centred over it on hover (always shown on touch screens). Not a home card:
// linked from the footer. The intro is drafted by Claude for Abhi to rewrite.

const VERSIONS = [
  {
    name: 'V2',
    year: '2023',
    href: 'https://v2.abhi.work',
    screenshot: { src: '/images/software/sites/v2.webp', alt: "V2's home page" },
  },
  {
    name: 'V1',
    year: '2020',
    href: 'https://v1.abhi.work',
    recording: { src: '/images/software/sites/v1-loop.mp4', poster: '/images/software/sites/v1-loop.jpg', label: "V1's home page: a full-screen slideshow of photos advancing on its own, and a bar sweeping behind the menu links on hover" },
  },
];

export default function ThisSite() {
  return (
    <ProjectPage
      // Named for the project, like the other write-ups (2026-12-09)
      title="abhi.work"
      backLabel="Home"
      tag="Software"
      year="2020–now"
    >
      <Section>
        <Lede>My portfolio since 2020, designed and developed myself.</Lede>
        <BodyText>
          This site functions both as my portfolio for creative and software projects and also as a case study for new design experiments as I grow in my career. It&rsquo;s currently on the third iteration of the design. You can explore the archived V1 and V2 designs below.
        </BodyText>
      </Section>

      <Section>
        {VERSIONS.map((v) => (
          <a key={v.name} className="v3-version" href={v.href} target="_blank" rel="noopener noreferrer">
            {v.recording ? <ScreenRecording {...v.recording} /> : <Screenshot {...v.screenshot} />}
            <span className="v3-version-label">
              <span className="v3-version-panel">
                <span className="v3-version-year">{v.year}</span>
                <span className="v3-version-visit">Visit {v.name} <span aria-hidden="true">{EXTERNAL_ARROW}</span></span>
              </span>
            </span>
          </a>
        ))}
      </Section>
    </ProjectPage>
  );
}
