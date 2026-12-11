# abhi.work V3 — to-do

Open items before launch. Items marked **(Claude)** are build tasks; the rest need Abhi. Design reasoning lives in `V3-ethos.md`.

The main jobs: **content**, **the Fourthwall domain move**, and **launching** (merge and deploy). Design and layout are final. The rest supports them.

## Before merging `design-engineer` (2026-12-09)

Four pieces left; everything else on the branch is ready, including the analytics fixes (which start counting correctly only once this is deployed). Details for each are in section 1.
- [ ] **Biorce Design System** (`/biorce-design-system`): real screens in place of the stubs (done 2026-12-10: split mosaic lead is the one image; a Storybook screenshot was tried and removed), copy in your own words, the two inferred lines checked, share image
- [ ] **Spool**: its GitHub README read as a stranger would (it's the card's landing page now), screenshots current, phone crop at `/dev/cards`
- [ ] **Pebble**: the same README pass, newer screenshots (Rebuild button, private posts; not a test post), phone crop at `/dev/cards`
- [ ] **This site** (`/this-site`, cut down to an intro plus V2 and V1, 2026-12-09): the two intro lines in your own words, share image
- [ ] Then commit, merge and deploy, and open `abhi.work/?notrack` on your own browsers

## 1. Content

**Design engineer shift** (2026-12-06, branch `design-engineer`; why in `V3-ethos.md`, change log)
- [x] **(Claude)** Ethos: goal, jobs and voice now lean toward design engineering hiring managers
- [x] **(Claude)** New card order, revised 2026-12-10 for the LinkedIn post: Biorce Design System, Photo portfolio, YouTube, Miami Vice, User Void, Pebble, Spool, TWMY, Indulgent. Editorial and Drumming are off the stack, with pages kept, pages kept but unlinked (back links "← Home")
- [x] **(Claude)** Pebble and Spool restored as standalone pages (since 2026-12-09 their cards link straight to GitHub instead; the pages stay in the code, unlinked); `/software` page deleted (redirects home since 2026-12-09); Thumbmock and Dime no longer on the site
- [x] **(Claude)** Biorce Design System card and page (`/biorce-design-system`, Software · 2026, no label), screens stubbed
- [x] **(Claude)** "How this site was built" (`/this-site`), linked from the footer, with a live hover-sweep demo. **Cut down 2026-12-09** to "This site": two intro lines, then V2 and V1, each screen a link, with "Visit V2 ↗" centred over it on hover. The sweep demo, the decision write-ups and the V3 screenshot are gone
- [x] Home intro chosen and in: "I'm a design engineer, building interfaces and design systems in Austin, TX. I also make albums and photographs, and lately I'm documenting my car build on YouTube."
- [x] **(Claude)** About: contact form replaced by hi@abhi.work; `/api/contact` deleted
- [ ] **(Abhi)** Optional: remove `RESEND_API_KEY` and `CONTACT_TO_EMAIL` from Vercel (nothing uses them now)
- [ ] **(Abhi)** About bio still opens "I'm a creative and software engineer"; consider matching the home intro's "design engineer"
- [ ] **(Abhi)** Resume headline: "Design Engineer", to match the intro (job entries keep their real titles)
- [ ] **(Abhi)** Design system screens into `public/images/software/biorce-design-system/`: your all-components graphic (done 2026-12-10: dark mosaic on the home card, split mosaic as the page lead, portrait versions on phones; fix the near-black "Study details" heading in the portrait export), then Storybook (tokens; light vs dark; keyboard focus; a JSDoc or llms.txt; a PR review against Figma; the changelog), Aika if allowed. Swap each `stub` for `screenshot` in `DesignSystem.js`
- [ ] **(Abhi)** Ask Biorce if the public Storybook (biorce-ui-main.dev.biorce.eu) can be linked from the page; if yes, add "Storybook ↗" to the facts panel
- [x] Hierarchy trial on the Biorce Design System page: settled by the 2026-12-10 redesign (headings and the AI note in the facts kept; tone panels dropped; switch removed)
- [ ] **(Abhi)** Commit the `design-engineer` branch: nothing on it is committed yet, including the earlier uncommitted Software-page work it started from
- [ ] **Live demos on subdomains** (2026-12-09, after Michael Kolesidis's site, where each card opens the live project on his own domain). Once one is up, its card links to the demo instead of GitHub, the demo links to the repo, and the card moves back up the stack (it was lowered to 6th and 7th on 2026-12-10 until then):
  - [ ] `spool.abhi.work`: a public Spool with a curated sample of film rolls (no private frames). Deploy it separately from the Raspberry Pi and NAS (e.g. Vercel), with the sample bundled; never expose the home instance. Highest impact: engineering and photography in one link
  - [ ] `pebble.abhi.work`: a demo instance (`node scripts/setup.js --prefix=demo`) with a shared demo login, uploads off or capped, and a nightly reset to seed posts
- [ ] **(Abhi)** Pebble and Spool now land on GitHub: read both READMEs as a stranger would (they're the landing pages now), and make sure the screenshots near the top are current
- [ ] **(Abhi)** Check the new write-up template's drafted bits (2026-12-09): the four ledes, and the spec rails' facts (Pebble's stack and "In use on a client's blog"; Spool's stack and "Runs on"; the design system's new lede and facts strip (Started, Scale "80+ components", Stack, How))
- [ ] **(Abhi)** Design system copy is drafted from your answers (2026-12-06); rewrite it in your own words, and check the two lines that are my inference: "the third tier stays small on purpose" and "an agent that can see what already exists reaches for it"
- [ ] **(Abhi)** Spool copy is still the README draft from 2026-11-09
- [ ] Share images to crop at `/dev/og` (`biorce-design-system.jpg` done 2026-12-10 from the wide split mosaic): `spool.jpg`, `this-site.jpg` (none exist yet). `pebble.jpg` is back under its own name
- [ ] Phone crops at `/dev/cards` for the Pebble and Spool cards (the old Software card's crops for Thumbmock and Dime will drop out on the next save)
- [x] **(Claude)** Home cards are now a deck of whole, outlined cards receding in 3D (replaces the title-bar stack and content trimming)
- [ ] **(Abhi)** Try the card deck on a real iPhone (momentum scrolling) and in Safari
- [ ] **(Abhi)** Hero: move `living-room` (Miami Vice) to slot 3 in both sets at `/dev/hero`, then run `build-hero.py`

**Hero montage** (20 desktop slides, 16 phone slides, 3 s each, re-ordered 2026-11-06; compressed into `public/hero/`, ~18 MB. To change them: reorder at http://localhost:3000/dev/hero, run `python3 scripts/build-hero.py`, commit `public/hero/`)

**First impression on phones** (UX audit 2026-11-06, after a designer asked "who's this chick?"; full report in `V3-ux-audit.md`): on a phone, the first screen is a portrait under the name, with no caption, and the intro sentence sits below the fold. Fixes:
- [x] Re-pick both hero sets around Abhi's own world (Abhi's re-pick 2026-11-06, kept in `app/data/hero-picks.handpicked.json`)
- [x] Claude's re-order of the hero, kept and committed ("ux update", 2026-11-06): opens on `cutting-miata`, then `room`, `shivering-demons`, `me`. To go back to Abhi's picks: copy `hero-picks.handpicked.json` over `hero-picks.json`, run `build-hero.py`
- [x] **(Claude)** Show the whole intro sentence on the first phone screen (2026-11-06: hero leaves 150px for it on every screen, phone floor 380px; fits on 320px phones up to 2560px desktops, `app/styles/v3.scss`)
- [x] **(Claude)** Show slide captions on phones too (2026-11-06)
- [ ] Five-second test with 3–5 people who don't know Abhi: show the phone for 5 s, ask "whose site is this, and what do they do?"

**Miami Vice**
- [x] **(Claude)** Renamed "Miami Vice Cocaine Dream" to Miami Vice Fever Dream (2026-11-06): home card, page title, project page heading and statement, Photo portfolio alt texts
- [ ] Book carousel on the Miami Vice page is commented out for now (`app/miamivice/MiamiVice.js`); bring it back or remove it
- [ ] Check the old title isn't out there: Instagram, captions, prints. The share image (`/og/miamivice.jpg`) is a photo crop, so it's unaffected

**Cards**
- [x] **(Claude)** Merged Merry Jane & The Fondas and Live drumming into one Drumming card and page (2026-11-07, `/music/drumming`; old URLs redirect)
- [x] **(Claude)** ~~One Software card and page~~ **Superseded 2026-12-06** (see Design engineer shift above; the sub-items below for Thumbmock, Dime and the site versions no longer apply). Was: one Software card and page (2026-11-22, `/software`) in place of the Pebble card and the planned Spool card: Pebble, Spool, Thumbmock, Dime, then the site's three versions (V3 → V2 → V1). `/pebble` and `/spool` redirect to their sections; `/software` no longer redirects to The World Misses You. The home intro's "software" links here; About links the old sites in one line
  - [ ] **(Abhi)** Rewrite the Spool, Thumbmock, Dime and site-version copy in your own words (Pebble's is already yours, trimmed slightly to fit one section)
  - [ ] **(Abhi)** Check the facts in the drafts: Thumbmock's year (2026, from the repo) and whether you built it for your own channel (worth saying if so); that V2 (2023) was coded by hand, as the note under the intro says
  - [ ] **(Abhi)** Keep or change the line on how they're made ("built with Claude Code; the ideas, design and decisions are mine")
  - [ ] Share image: `/og/software.jpg` is Pebble's old one for now; crop a new one at `/dev/og`
  - [ ] Pebble's better screenshots (still open): the editor shot is a test post, and both screens predate the Rebuild button and private posts. Replace `public/images/software/pebble/` files under the same names, then run `build-image-sizes.py`
  - [ ] Confirm whether to name Pebble's client
  - [ ] Phone crops for the new card photos at `/dev/cards`

**Smaller copy**
- [ ] Say hi's share image still shows the V2 site: replace it after reshooting the Say hi desk video (Housekeeping), cropping a frame at http://localhost:3000/dev/og. The other 12 share images are final (2026-11-03)

## 2. Fourthwall domain move (merch launch): done 2026-11-04

The code is done: the custom storefront lives at `abhi.work/merch`, the checkout link reads its domain from `FOURTHWALL_CHECKOUT_DOMAIN` (`app/lib/fourthwall.js`), and `next.config.js` already holds the `shop.abhi.work` redirects. What's left is settings and DNS, **in this order**: Fourthwall's checkout currently lives at `shop.abhi.work`, so it has to move to `checkout.abhi.work` *before* `shop.abhi.work` is pointed at this site, or checkout breaks in between.

**A. Get the env vars onto previews**
1. [x] Vercel → Settings → Environment Variables: add the **Preview** scope to `FOURTHWALL_STOREFRONT_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`; redeploy (all three set for Production, Preview and Development, checked 2026-11-04)

**B. Move Fourthwall's checkout to `checkout.abhi.work`**
2. [x] Optional: email support@fourthwall.com first (the domain change is self-serve). Worth asking: can "back to shop" links in order emails and after checkout go to `abhi.work/merch`; how long checkout is down during the switch; do old order links on `shop.abhi.work` keep working
3. [x] Fourthwall → Settings → Domain: change the custom domain from `shop.abhi.work` to `checkout.abhi.work`
4. [x] Porkbun → DNS: add the `checkout` record Fourthwall gives you
   - [x] Wait until Fourthwall shows it connected (working 2026-11-04: home, policy pages and support form all load over HTTPS)
5. [x] Vercel: set `FOURTHWALL_CHECKOUT_DOMAIN=checkout.abhi.work` (Production and Preview); redeploy, so the site's Checkout button goes to the new domain (the first redeploy failed on `next/font/google` with the build cache; the redeploy without the cache worked)
6. [x] Fourthwall checkout look (it's what people see during checkout): Site design → Layout → "Checkout" → skin **Dark**; Site design → Style → Colors to match the site; optional: the "Clean Frame" theme (Site design → Themes)

**C. Redirect `shop.abhi.work` to the new storefront**
7. [x] Vercel → Domains: add `shop.abhi.work` to this project
8. [x] Porkbun → DNS: change the `shop` record to Vercel's CNAME (replacing Fourthwall's; the 16 old `shop` and `support.shop` records were deleted, since Fourthwall made a new set under `support.checkout`); the redirects in `next.config.js` then take over:
      `shop.abhi.work` → `abhi.work/merch`, `/products/:slug` → `/merch/:slug`, `/pages/*` and `/contact` → `checkout.abhi.work`

**D. Verify and announce**
9. [x] One real order, refunded (order placed 2026-11-04: lands on a confirmation page on `checkout.abhi.work`, and the email links to the same page, both fine; refunded): checkout on `checkout.abhi.work`, where it lands after paying, the confirmation email, the support form
10. [x] Test old links: `shop.abhi.work`, a product, `/pages/returns-faq` (all redirect correctly, 2026-11-04)
11. [x] Update the shop link in the Instagram and YouTube bios to `abhi.work/merch`

## 3. Launch

Design and layout are final. Launching is its own step: everything lives on the `v3` branch.
- [x] **Archive V2 and V1** (2026-11-04). Both are Vercel projects with **no Git connection**, so they never rebuild or send failure emails. Each was deployed once from the CLI, from a `git archive` of its branch plus a `vercel.json` that sends `X-Robots-Tag: noindex`.
      - **`v2.abhi.work`** (project `v2.abhi.work`): `master` c68f7b8, which is `v2` (pushed). Its `vercel.json` also sets `framework: nextjs`. DNS: Porkbun `A v2 76.76.21.21`.
      - **`v1.abhi.work`** (project `v1.abhi.work`, formerly `portfolio`): the `v1` branch. Its `vercel.json` also sets `NODE_OPTIONS=--openssl-legacy-provider` (its webpack 4 fails on Node 24) and `outputDirectory: dist`.
      - **To update either one:** export its branch again, add the same `vercel.json`, and run `vercel deploy --prod`. Link by project ID (write `.vercel/project.json`), not by name: `vercel link --project <name>` quietly creates a new project when no project has that name.
- [x] Merge `v3` into `master` and deploy to production (abhi.work). Launched 2026-11-04 as a squash commit. The Production Fourthwall token was wrong (403, empty shop) and was replaced.
- [x] Right after: test the old V2 links still land somewhere (`/music`, `/software`, `/photo`, `/published` and a few V2 project URLs), and the 404 page. All 13 V2 pages load or redirect, and the 404 page works (2026-11-04)
- [x] **(Claude)** Performance pass: audited 2026-11-04 (Lighthouse mobile scores 71–95, CLS 0 everywhere, the hero memory fix confirmed working). All fixes done 2026-11-07 (uncommitted; production build passes):
  - [x] First photo on each page loads at once and shows without the fade (the 10–15 s LCP); `priority` on `FadeInOnLoad`
  - [x] Card hover photos load only once a card plays; `fetchPriority` on the first hero still; hero clips at CRF 30 (desktop 11 → 8.5 MB, phone 4.4 → 3.0 MB)
  - [x] `hi.mp4` 1.1 MB → 251 KB; merch loop loads only near view; cache headers (fonts 1 year; hero, images, videos 1 week); unused files kept as options (deleting them wouldn't speed anything up: no page downloads them); Inter was already resume-only
  - [x] Phone-sized photo copies (`scripts/build-image-sizes.py`, 42 → 16 MB for phones); dadalab originals capped at 2560px; merch photos resized through `/_next/image` (merch page 2.9 → 0.5 MB on a phone)
- [x] **(Claude)** New favicon (2026-11-07): the logo's "a" over the blurred blue of `dadalab2`, like the phone menu's background. Reverted to the original photo on 2026-11-20
- [x] **(Claude)** Optional: recapture Figma (done 2026-11-04: new row "V3 — current build (2026-11-04)" on "V3 (2026)", old 10-27 row moved to an archive page; changed since: sticky back link, Merry Jane and The World Misses You as single sequences, header spacing, phone hero, merch product pages)

## 4. Supporting

**Public email: `hello@abhi.work`** (free: Porkbun forward + Gmail "Send mail as"). Decided 2026-11-04: it goes to a **new Gmail used only for this**, not either login inbox. Public mail attracts phishing; in a separate inbox, anything claiming to be the bank or YouTube is fake by definition.
- [x] Create the new Gmail (done 2026-11-04): never used as a login anywhere else; its own strong password and 2FA; add it to the Gmail app on the phone
- [x] Porkbun → domain → Email: forward `hello@abhi.work` to the new Gmail (MX `fwd1`/`fwd2.porkbun.com` live 2026-11-04)
- [x] New Gmail → Settings → Accounts → "Send mail as" → add `hello@abhi.work` (works 2026-11-04: replies show only `hello@abhi.work`)
      SMTP `smtp.resend.com`, port 465 (SSL), user `resend`, password: a dedicated Resend API key
- [x] Confirm the verification code (arrives through the forward)
- [x] **(Claude)** Swap the site's visible email to `hello@abhi.work` (done 2026-11-04, `EMAIL` in `app/data/v3.js` and the resume page's contact line in `app/resume/Resume.js`) (`EMAIL` in `app/data/v3.js`; now only shown on the resume page)
- [x] Old sponsorship Gmail → Settings → Forwarding and POP/IMAP: forward to the new Gmail, archive Gmail's copy; reply from `hello@` so sponsors move over (no auto-reply: it confirms the address to spammers)
- [x] Then retire the old sponsorship account without deleting it (done 2026-11-05) (deleting stops the forward for good and the address can never be reissued): sign out everywhere, 2FA on, recovery email set to the new Gmail, sign in once a year (Google deletes accounts after 2 years without a sign-in). Consider deleting in a year or two, once nothing useful comes through
- [x] Update the YouTube business inquiries email and the Instagram contact button to `hello@abhi.work`
- [x] Rename the public email from `hello@` to `hi@abhi.work` (shorter, and echoes the Say hi page); `hello@` goes away, it was never given out (all done, confirmed 2026-11-07)
  - [x] Porkbun: change the `hello` forward to `hi` (or delete `hello` and add `hi`); test (done, confirmed 2026-11-06)
  - [x] Gmail "Send mail as": add `hi@abhi.work` (same Resend SMTP), verify, make default, then delete `hello@abhi.work` from the list
  - [x] **(Claude)** Swap the site from `hello@` to `hi@` (`EMAIL` in `app/data/v3.js`, `app/resume/Resume.js`; 2026-11-05, commit once `hi@` works)
  - [x] Update any place `hello@` was entered (YouTube business email, Instagram contact button, the old sponsorship account's forward if it points at `hello@`) and the resume PDF
- [ ] Optional: point `CONTACT_TO_EMAIL` (Vercel) at `hi@abhi.work`, so contact form mail lands in the same inbox
- [x] Update the resume PDF and re-export

**Login email security** (the two login addresses, financial and YouTube, are currently public)
- [ ] 2FA with an authenticator app on financial and YouTube accounts
- [x] Once `hello@` exists, stop giving out the login addresses; remove them from bios, sites and old profiles
- [ ] Best: move financial accounts to a fresh address that's never been shared

**Phone check** (on the real phone, after deploying): all done and working, 2026-11-04
- [x] Card deck pushes up smoothly mid-flick (needs iOS 26; older iOS shows one title at a time)
- [x] Inverting header reads well over photos in Safari (fixed bar, `mix-blend-mode: difference`)
- [x] The menu
- [x] Walk every page: hero, About, contact form (real send), Say hi, galleries, music, The World Misses You, Resume, merch → checkout
- [x] Text yourself link previews (add `?v=2` to beat iMessage's cache)

**Analytics and search** (from the GA review, 2026-12-09; GA property 361402937)
- [x] **(Claude)** Click events in `app/layout.js`: `contact_click` (any mailto), `resume_download` (any PDF), `begin_checkout` (Fourthwall checkout), `outbound_click` (any other site, with `link_domain`); `say_hi` from the Say hi button
- [x] **(Claude)** In-site page views fixed (`app/layout.js`): from 2026-03-01 only the first page of each visit was recorded (the layout re-sent `gtag('config')`, which GA4 ignores). Pages per visit before 2026-12-09 are undercounted. Leave GA's "page changes based on browser history events" (Admin → Data streams → Enhanced measurement) off, or pages count twice
- [x] **(Claude)** GA stays off away from abhi.work (localhost, Vercel previews), in browsers that report automation, and in any browser that has opened a page with `?notrack` (`?track` undoes it)
- [x] **(Claude)** `/software` now goes home (temporary redirect; it went to The World Misses You, where everyone left within a second)
- [x] **(Claude)** `/sitemap.xml` and `/robots.txt` (`app/sitemap.js`, `app/robots.js`). New public pages go in `PAGES` in `sitemap.js`
- [ ] **(Abhi)** Open `abhi.work/?notrack` once on each of your own browsers and phones
- [ ] **(Abhi)** GA → Admin → Events: mark `contact_click` and `resume_download` as key events (they appear there about a day after the first one fires)
- [ ] **(Abhi)** GA → Explore: save a segment that leaves out sessions where landing page is `/merch` AND OS is Windows AND source is `(direct)`. The /merch bots (≈50 a day since 2026-11-24, all headless Chrome on Windows, 0 engaged) inflate every total; the `navigator.webdriver` check may not catch them
- [ ] **(Abhi)** Google Search Console: add `abhi.work` as a Domain property (verify with a DNS TXT record at Porkbun), then submit `https://abhi.work/sitemap.xml`. Google sent only 78 visits in the past year
- [ ] **(Abhi)** Optional, if the bots keep growing: Vercel → Firewall → Bot protection, checking that link previews (iMessage, Slack, LinkedIn) still load

**Housekeeping**
- [ ] Small decisions: LED experiments footage; reshoot the Say hi desk video (still shows V2); darken the top of the merch backdrop? (the nav and "← Merch" are hard to read over the bright sunset)
