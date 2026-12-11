'use client';

import ProjectPage from '../components/v3/ProjectPage';
import { Section, Lede, Plate, Decisions } from '../components/v3/ProjectBlocks';

// The Biorce Design System (2026-12-06), which Biorce's main product, Aika, is
// built on. Redesigned short (2026-12-10): one sentence, the component mosaic
// with four facts attached under it, then the three decisions worth showing.
// Nothing is said twice: the old overview paragraph, Company and Status all
// repeated the lede, and the AI note is now one of the facts.
//
// Copy drafted by Claude from Abhi's answers, for him to rewrite.
export default function DesignSystem() {
  return (
    <ProjectPage
      title="Biorce Design System"
      projectId="biorce-design-system"
      tag="Software"
      year="2026"
    >
      <Section>
        <Lede>The design system every new Biorce product is built on. Before it, each product drifted its own way.</Lede>
        {/* Abhi's mosaic, split light and dark: the home card shows the dark half
            alone, so the page opens on the same picture with both themes, which the
            first decision explains. The wide banner on desktop; on phones the
            portrait version, readable at that width */}
        <Plate
          screenshot={{
            src: '/images/software/biorce-design-system/mosaic-split.webp',
            phoneSrc: '/images/software/biorce-design-system/mosaic-split-portrait.webp',
            alt: 'Components from the Biorce Design System, split diagonally between light and dark mode: file uploads, alerts, buttons, tabs, progress bars, sliders, avatars and status tags',
            priority: true,
          }}
          facts={[
            ['Started', 'April 2026, from scratch'],
            ['Scale', '80+ components, used by about 30 engineers'],
            ['Stack', 'Radix UI, CSS Modules, strict TypeScript, Storybook, Changesets'],
            ['How', 'Directing AI coding tools; the architecture, APIs and decisions are mine'],
          ]}
        />
      </Section>

      <Section title="Three decisions">
        {/* Kept to about the same length, so the three columns end together */}
        <Decisions items={[
          {
            title: 'Three tiers of tokens',
            text: <>Raw values, then roles that say what a value is for, then a few values owned by one component. Components only read roles, so a change of meaning happens in one place, and light and dark mode are each role holding two values.</>,
          },
          {
            title: 'Built for agents as well as people',
            text: <>An llms.txt for the library, a JSDoc on every component saying when to use it, and a changelog with migration steps. An agent that can see what already exists uses it instead of inventing a one-off.</>,
          },
          {
            title: 'Checked against the design',
            text: <>Every pull request is checked against its ticket and, through Figma&rsquo;s MCP server, against the design itself, so drift is caught in review instead of after it ships.</>,
          },
        ]} />
      </Section>
    </ProjectPage>
  );
}
