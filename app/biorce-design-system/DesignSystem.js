'use client';

import ProjectPage from '../components/v3/ProjectPage';
import HierarchyTrial from '../components/v3/HierarchyTrial';
import { Section, BodyText, Lede, Overview, ScreenStub, ScreenPair, Decisions } from '../components/v3/ProjectBlocks';

// The Biorce Design System (2026-12-06), which Biorce's main product, Aika, is
// built on. Kept brief on purpose (2026-12-09): most visitors read the top and
// skim one more screen, so the page is the lede, the intro beside its facts, the
// all-components graphic, then the three decisions worth showing (tokens, agents,
// checks against Figma) in one panel and two screens. Light and dark,
// accessibility and the changelog are folded into those rather than given sections.
//
// Copy drafted by Claude from Abhi's answers, for him to rewrite. Screens are
// stubs until sanitized ones are supplied (public/images/software/biorce-design-system/).
export default function DesignSystem() {
  return (
    <ProjectPage
      title="Biorce Design System"
      projectId="biorce-design-system"
      tag="Software"
      year="2026"
      // Said plainly how it was made, as on the other software pages
      statement={<p className="v3-software-note">I built it directing AI coding tools; the architecture, the API of every component and the decisions below are mine.</p>}
    >
      <Section>
        <Lede>The design system every new Biorce product is built on, Aika included.</Lede>
        <Overview specs={[
          ['Company', 'Biorce'],
          ['Stack', 'Radix UI, CSS Modules, strict TypeScript, Storybook, tsup, Changesets'],
          ['Scale', 'About 70 components, used by about 30 engineers'],
          ['Status', 'The default for all new product work'],
          // Trial only: the AI note as a fact instead of a line above the lede
          ['How', 'Directing AI coding tools; the architecture, the API of every component and the decisions are mine', 'v3-trial-only'],
        ]}>
          <BodyText>
            I built it from scratch starting in April 2026: the tokens, the components, their documentation and the way they&rsquo;re released. Before it, the company&rsquo;s products drew on a loose component library and each drifted its own way. Now every new project is built on this one.
          </BodyText>
        </Overview>
        <ScreenStub label="Image: every component on one screen (Abhi's graphic)" />
      </Section>

      {/* The page's second chapter, on a band (2026-12-09) */}
      <Section title="Three decisions" band>
        <Decisions items={[
          {
            title: 'Three tiers of tokens',
            text: <>Primitives are the raw palette and scale. Roles say what a value is for: a surface, muted text, a focused border. A small third tier holds values that belong to one component, like a data table&rsquo;s maximum width. Components read roles and never primitives, so changing what something means happens once. Light and dark mode fall out of the same idea, since each role simply holds two values, and focus styles and contrast are built in the same way.</>,
          },
          {
            title: 'Built for agents as well as people',
            text: <>Agents get an llms.txt documenting the library, a JSDoc on every component saying when to use it, and a changelog with migration steps for every breaking change, the same one that keeps upgrades painless for the team. An agent that can see what already exists uses it instead of inventing a one-off.</>,
          },
          {
            title: 'Checked against the design',
            text: <>Every pull request is checked against its ticket and, through Figma&rsquo;s MCP server, against the design itself, so drift is caught before it ships.</>,
          },
        ]} />
        <ScreenPair screens={[
          { stub: 'Screen: Storybook, one value traced through the three tiers' },
          { stub: "Screen: a component's JSDoc in the editor" },
        ]} />
      </Section>
      {process.env.NODE_ENV === 'development' && <HierarchyTrial />}
    </ProjectPage>
  );
}
