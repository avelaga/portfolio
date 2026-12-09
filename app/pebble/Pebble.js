'use client';

import ProjectPage from '../components/v3/ProjectPage';
import Button from '../components/v3/Button';
import { Section, ScreenPair, BodyText, Lede, Overview, Details } from '../components/v3/ProjectBlocks';
import { EXTERNAL_ARROW } from '../components/v3/arrows';

const REPO = 'https://github.com/avelaga/pebble';

// The copy is Abhi's own (2026-11-09). The page follows the write-up template
// (2026-12-09): a plain lede, the prose beside a spec rail in one panel, the two
// screens side by side, then close-ups of the parts the text mentions.
// The lede is drafted from his own words, for him to edit.
export default function Pebble() {
  return (
    <ProjectPage
      title="Pebble"
      projectId="pebble"
      tag="Software"
      year="2026"
    >
      <Section>
        <Lede>A dead simple blog editor you host yourself, free to use.</Lede>
        {/* The repo is where the project lives, so it's linked up front in the rail */}
        <Overview specs={[
          ['Role', 'Design and code'],
          ['Stack', 'Cloudflare Workers, D1 and R2, Hono, Tiptap'],
          ['Status', 'In use on a client’s blog'],
          ['Code', <a key="gh" href={REPO} target="_blank" rel="noopener noreferrer">GitHub {EXTERNAL_ARROW}</a>],
        ]}>
          <BodyText>
            Pebble is a minimalist, self-hosted headless blog CMS built on serverless infrastructure - AKA a dead simple blog editor that you host yourself and is free to use.
          </BodyText>
          <BodyText>
            It includes a minimalist editor to create and manage blog posts, lets you write in both rich text or HTML (useful if you want to embed interactive elements like calculators or charts), and lets you rebuild your site with a single button when your changes are finalized. This means you can optimize your site performance and SEO with static site generation.
          </BodyText>
          <BodyText>
            It&rsquo;s completely tech stack agnostic - it includes an editor UI and an API to access posts - allowing you to integrate it with whatever frontend you&rsquo;re already using.
          </BodyText>
          <BodyText>
            Sticking with the theme of minimalism and simplicity, Pebble is also set up with a single setup script, which prompts you to connect a Cloudflare account and then handles the database, image storage, API and editor creation on its own.
          </BodyText>
        </Overview>
        <ScreenPair screens={[
          { src: '/images/software/pebble/posts-dark.webp', alt: "Pebble's list of posts, with each post's status, tags and actions, and the Rebuild site button", priority: true },
          { src: '/images/software/pebble/editor-dark.webp', alt: "Writing a post in Pebble's editor: formatted text, a code block, a quote and an embedded photo of Abhi with his Miata" },
        ]} />
        <Details items={[
          { src: '/images/software/pebble/detail-rebuild.webp', alt: "Pebble's Rebuild site button beside New Post", caption: 'One button rebuilds the site' },
          { src: '/images/software/pebble/detail-toolbar.webp', alt: "The editor's formatting toolbar: bold, italic, headings, list, code, quote, image", caption: 'Rich text, or raw HTML' },
        ]} />
      </Section>

      <Section>
        <div className="v3-product-close">
          <BodyText>Check out the code and full documentation on GitHub.</BodyText>
          <Button href={REPO} external>View on GitHub <span aria-hidden="true">{EXTERNAL_ARROW}</span></Button>
        </div>
      </Section>
    </ProjectPage>
  );
}
