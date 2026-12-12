'use client';

import ProjectPage from '../components/v3/ProjectPage';
import { Section, Lede, Screenshot, BodyText } from '../components/v3/ProjectBlocks';

// The Biorce Design System (2026-12-06), which Biorce's main product, Aika, is
// built on. Simplified (2026-12-12) to title, subtitle, banner and one
// paragraph: the work is private, so the page's job is a strong picture and a
// short, specific account. The paragraph (Abhi's own, 2026-12-12) runs
// ownership and adoption, the token system, then the AI-forward docs.
export default function DesignSystem() {
  return (
    <ProjectPage
      title="Biorce Design System"
      projectId="biorce-design-system"
      tag="Software"
      year="2026"
    >
      <Section>
        <Lede>The design system every new Biorce product is built on.</Lede>
        {/* Abhi's mosaic, split light and dark: the home card shows the dark half
            alone, so the page opens on the same picture with both themes. The wide
            banner on desktop; on phones the 4:5 version, readable at that width */}
        <Screenshot
          src="/images/software/biorce-design-system/mosaic-split.webp"
          phoneSrc="/images/software/biorce-design-system/mosaic-split-phone.webp"
          alt="Components from the Biorce Design System, split diagonally between light and dark mode: file uploads, alerts, buttons, tabs, progress bars, sliders, avatars and status tags"
          priority
        />
        <BodyText panel>
          I built our design system from scratch, building it out to 70+ components, and it&rsquo;s now used by 30+ engineers as the UI default for all new products. The system is architected with a token system, allowing for consistent styling across components, and supports both dark and light mode. It&rsquo;s also built to be AI-forward &ndash; with packaged llms.txt, JSDocs, and changelogs &ndash; which enable engineers to build rapidly and accurately with AI agents.
        </BodyText>
      </Section>
    </ProjectPage>
  );
}
