# Websitter: Website Expansion Plan (for Codex)

**Goal:** grow https://websitter.in/ from a one-page landing site into a 102-page, SEO / AEO / GEO-ready agency website for Hyderabad, **without changing the existing design in any way**.

**How to use this file:** work through the phases in order. Finish a phase, pass its gate, commit, then move on. Never start the next phase with a failing gate. Keep `docs/PROGRESS.md` updated (checkbox per phase and per batch of pages).

Companion file: `routes.manifest.json` has the same route list as section 11, in machine-readable form. Use it as the single source of truth for routing, sitemap and validation.

---

## 0. Non-negotiable rules (read first)

1. **Design is locked.** The owner paid for the current UI/UX and it must stay identical. Every new page is built from the existing design language only: off-white `#F3F3F3` background, near-black text, lime `#ccff00` accent, black sections with off-white type, Space Grotesk (display) + JetBrains Mono (utility), oversized all-caps headlines with tight tracking, 24-40px rounded cards, pill/circle CTAs, thin dividers, the fixed 80px grid background, lime hover states.
2. **No new colours, fonts, radii, shadows or animation styles.** Do not edit `tailwind.config`, `index.css` or any existing class definition. Additions to CSS must be new, namespaced classes that reuse existing tokens. If something seems to need a new visual element, build it by recombining existing components and tell the owner in `docs/PROGRESS.md`.
3. **The home page `/` is not rebuilt.** Only permitted changes to it are listed in Phase 0 and Phase 1 (encoding fixes, head/SEO, link wiring). A pixel-diff test must show **zero** visual change on `/`.
4. **Never invent facts.** No fake testimonials, client results, review counts, awards, addresses, team sizes, "years of experience" or statistics. Use only: what is in the Websitter service catalog, what is already on the live site, and what the owner supplies (section 13). Where proof is missing, use a neutral CTA instead of a made-up number.
5. **No invented prices.** Use only the prices already in the existing Pricing section. Everything else says "Get a quote".
6. **Indian English, correct UTF-8** (₹, em dash, bullets, ©). The current site has broken encoding (`â€”`, `â‚¹`); this is fixed in Phase 0 and must never reappear.
7. Do not add heavy dependencies. Reuse what is already in `package.json` (many are unused; use them rather than adding new ones).

### Paste-ready `AGENTS.md` (put at repo root)

```md
# Agent rules for Websitter
- Design is locked. Reuse existing components/classes/tokens only. Never change tailwind.config or existing CSS.
- Home page must stay pixel-identical (run `npm run test:visual`).
- No invented stats, testimonials, prices, addresses. Missing data -> neutral copy + note in docs/PROGRESS.md.
- Pages are data files in src/content/pages/** rendered by templates in src/templates/**. Do not hand-write one-off page JSX.
- Every page must pass `npm run check:seo` and `npm run check:links`.
- Work phase by phase per docs/Websitter_Codex_Build_Plan.md. Commit per batch.
```

---

## 1. Scope

| Item | Count |
|------|-------|
| Total routes (incl. home, 2 added index hubs and six starter blog posts) | 108 |
| P1: build before launch | 38 |
| P2: first 30-60 days | 46 |
| P3: fill in as site grows | 18 |
| Blog | 6 starter posts, then ongoing |

Pillars: Digital Marketing, Website Services, Video & Creative (incl. AI video), Business Solutions (custom CRM, domains, tax filing, chatbots), Packages, Industries, Locations, Core and Legal.

---

## 2. Current state (from the audit) and what stays

**Stack:** React 19, TypeScript, Vite 5 (SWC), Tailwind 3, shadcn/ui + Radix, React Router (`/` and `*`), React Query, Lucide, Sonner, Google Apps Script form endpoint. Hosted on a static host (`*.pages.dev` style).

**Keep exactly:** navigation, hero, Selected Works carousel, pricing grid, services marquee, about, contact section and modal, footer, all animations, design tokens.

**Problems that block a 100-page SEO site (fixed in phases 0-1):**

| Problem | Why it matters | Fix |
|---------|----------------|-----|
| Client-side SPA, empty HTML body | Search engines and AI crawlers see little content on 100 pages | Build-time prerender of every route to static HTML (Phase 1) |
| No `sitemap.xml` | Slow discovery | Generated at build (Phase 7) |
| Broken character encoding | Visible garbage in copy | Fix in Phase 0 |
| Runtime logo conversion + POST to `/api/save-image` | Failed requests in production, unsafe dev endpoint | Use the existing PNG files directly; delete middleware |
| Large images (5209x5210 JPEG, 1.5 MB PNGs), no lazy loading, no dimensions | Poor Core Web Vitals | Resize, WebP/AVIF, width/height, lazy (Phase 0) |
| Form uses `no-cors`, so success is not verified; Apps Script email HTML not escaped | Lost leads, injection risk | Escape in Apps Script, add source tracking (Phase 0) |
| Nav only has Home/Work/About/Contact | 100 pages would be unreachable | Add Services entry + footer link columns (Phase 1) |
| `*` route returns the SPA shell with 200 | Soft 404s | Real `404.html` from prerender (Phase 1) |

---

## 3. Architecture decision

**Keep Vite + React + Tailwind. Do not migrate to Next.js** (a migration risks the locked design and costs more for no extra benefit here).

**Add static prerendering (SSG):**

- `src/entry-client.tsx`: `hydrateRoot` on the client.
- `src/entry-server.tsx`: exports `render(url)` using `react-dom/server` with React Router's static router.
- `scripts/prerender.ts`: reads `routes.manifest.json`, calls `render(path)` for each route, injects the HTML plus head tags into the built `index.html` template, and writes `dist/<path>/index.html`. Also writes `dist/404.html`.
- Build command becomes: `vite build` (client) -> `vite build --ssr src/entry-server.tsx` -> `tsx scripts/prerender.ts` -> `tsx scripts/generate-sitemap.ts`.
- Head management: use `react-helmet-async` (or a small custom collector). **Verify** that prerendered HTML actually contains the title, meta, canonical and JSON-LD for each page.
- All browser-only code (`window`, `document`, `IntersectionObserver`, `requestAnimationFrame`) must live inside `useEffect` or be guarded so server rendering never crashes.
- **Page content must be code-split per route** (dynamic import of `src/content/pages/**`). Do not bundle 100 pages of copy into the main JS. On the client, preload the matched route's module before `hydrateRoot` so there are no hydration mismatches.
- Hosting output: `dist/<path>/index.html` folders work on Cloudflare Pages/Netlify. Add `public/_redirects` (force trailing slash, no duplicate URLs) and `public/_headers` (cache static assets long, HTML short) if the host is Cloudflare Pages. Confirm the host with the owner.

**Canonical host:** `https://websitter.in/` (trailing slash, https, no `www`). Check that the current `canonical` and Open Graph URLs point here and not to a `pages.dev` address.

---

## 4. Target folder structure

Move existing files with `git mv` and update imports only. **Zero change to file contents** when moving. Verify with the visual test after the move.

```
websitter/
├─ AGENTS.md
├─ docs/
│  ├─ Websitter_Codex_Build_Plan.md      # this file
│  ├─ PROGRESS.md                        # phase + batch checkboxes, notes for owner
│  ├─ CONTENT_GUIDELINES.md              # tone, structure, word counts (from section 7)
│  └─ QA_CHECKLIST.md
├─ public/
│  ├─ robots.txt
│  ├─ llms.txt
│  ├─ _redirects   _headers
│  ├─ favicon.svg  site.webmanifest
│  └─ images/
│     ├─ brand/                          # existing logo PNGs (used directly)
│     ├─ portfolio/                      # existing portfolio images, optimised
│     └─ generated/
│        ├─ ads/                         # Google Ads / Meta ad mockups
│        ├─ mockups/                     # dashboards, CRM, GBP, social, site mockups
│        ├─ illustrations/               # line-art SVGs
│        └─ og/                          # 1200x630 social cards, one per page
├─ scripts/
│  ├─ prerender.ts
│  ├─ generate-sitemap.ts
│  ├─ generate-images.ts                 # renders mockup components -> WebP
│  ├─ check-seo.ts
│  ├─ check-links.ts
│  └─ check-content.ts                   # word count, duplication, banned phrases
├─ tests/
│  ├─ visual/                            # Playwright baselines for "/"
│  └─ seo/
├─ src/
│  ├─ entry-client.tsx   entry-server.tsx
│  ├─ app/                               # App.tsx, router.tsx, providers
│  ├─ components/
│  │  ├─ ui/                             # shadcn, untouched
│  │  ├─ layout/                         # Navigation, Footer, PageShell
│  │  ├─ home/                           # existing Hero, Portfolio, Pricing, Services, About, Contact
│  │  ├─ sections/                       # NEW reusable page sections (section 6)
│  │  └─ mockups/                        # NEW React mockup components used to render images
│  ├─ templates/                         # ServicePage, HubPage, PackagePage, IndustryPage,
│  │                                     # LocationPage, BlogIndexPage, BlogPostPage, LegalPage,
│  │                                     # CoreInfoPage, ContactPage, AboutPage, PortfolioPage, ...
│  ├─ content/
│  │  ├─ site.ts                         # brand, phone, email, socials, service areas
│  │  ├─ routes.manifest.json            # copy of the manifest
│  │  ├─ shared/                         # reusable FAQs, process steps, CTA copy
│  │  ├─ pages/
│  │  │  ├─ core/  digital-marketing/  website-services/  video-creative/
│  │  │  ├─ business-solutions/  packages/  industries/  locations/  legal/
│  │  └─ blog/
│  ├─ seo/                               # Head.tsx, schema builders, meta helpers
│  ├─ lib/   hooks/   types/
│  └─ index.css                          # unchanged
```

One page = one data file, named after its slug, e.g. `src/content/pages/digital-marketing/google-ads-agency-in-hyderabad.ts`.

---

## 5. Design lock: how to reuse the existing UI

1. **Extract, do not redraw.** Open each existing section component and copy its exact JSX + Tailwind classes into reusable section components under `src/components/sections/`. Example: the "Selected Works" card style becomes `ProjectCard`; the pricing card becomes `PackageCard`; the services marquee becomes `ServiceMarquee`.
2. Page layout wrapper `PageShell` = existing Navigation + grid background + existing Footer (extended with link columns using the same typography).
3. Page heroes use the existing hero typography (oversized all-caps Space Grotesk, tight tracking, lime highlight) at a smaller scale using existing responsive size steps.
4. Buttons: only the existing circle/pill CTAs. The primary CTA on every page opens the **existing contact modal**; the secondary CTA is the existing WhatsApp "Let's Talk" button.
5. Allowed navigation change: add one item, **Services**, linking to `/services/`, styled exactly like Home/Work/About/Contact. Mobile: same overlay, same logo flip. Footer: add link columns (Services, Industries, Areas, Company) in the existing footer style.
6. Reveal-on-scroll: reuse the existing IntersectionObserver hook. Respect `prefers-reduced-motion` on new components.
7. Visual regression: Playwright screenshots of `/` at 375, 768, 1440 px taken **before any change** (Phase 0). They must match after every phase.

---

## 6. Templates and section library

### Section components (`src/components/sections/`)

`PageHero`, `BreadcrumbBar`, `AnswerBlock` (the 40-60 word direct answer), `FeatureGrid`, `ProcessSteps`, `DeliverablesList`, `PackageCards`, `ComparisonTable`, `MockupShowcase` (generated image + caption), `FaqAccordion` (Radix accordion in site style), `RelatedLinks`, `LocationFacts`, `IndustryChallenges`, `CtaBand`, `ProjectStrip` (only real projects), `StatsRow` (only real numbers; hidden if none), `ArticleBody`, `LegalBody`.

### Section order per template

**ServicePage** (digital-marketing, website-services, video-creative, business-solutions):
Breadcrumb -> Hero (H1 with the service + Hyderabad) -> AnswerBlock -> "What you get" FeatureGrid -> MockupShowcase (generated image) -> ProcessSteps -> Relevant package cards (links to package pages) -> Who it is for (industries) -> FaqAccordion (5-7) -> RelatedLinks (hub + 3 siblings) -> CtaBand.

**HubPage:** Hero -> AnswerBlock -> grid of all child pages (card per child with one-line description) -> short "how we work together" -> FAQ -> CtaBand.

**PackagePage:** Hero -> what's included (taken from the catalog PDF wording) -> "one-time vs monthly vs partner plan" ComparisonTable (Launch Setup / Growth & Management / Partner Plan) -> process -> FAQ -> CtaBand. Prices only if they exist in the current Pricing section.

**IndustryPage:** Hero -> AnswerBlock -> IndustryChallenges -> which services work best for this sector (links) -> channel mix -> process -> FAQ -> CtaBand. Real-estate, IT/SAP training, EXIM and AV/event rental are current client sectors: use general sector insight, **never name or quote clients unless the owner supplies approval**.

**LocationPage:** Hero -> AnswerBlock -> LocationFacts (what the area is known for and the kinds of businesses there) -> services most useful for businesses there -> how we work with local businesses -> FAQ -> links to neighbouring areas -> CtaBand. Content must be genuinely different per area (see section 8).

**BlogPostPage / BlogIndexPage:** standard article layout in the site's editorial style, author, published/updated dates, related service links, FAQ where relevant.

**LegalPage:** plain readable text. Privacy, Terms and Refund must be written for a freelance/agency business in India and marked for the owner to review with a professional.

**Tax filing pages:** state clearly whether Websitter files in-house or through a partner CA/tax professional (**owner to confirm**) and include a short non-advice disclaimer.

---

## 7. Content system and rules

### Page data schema (`src/types/page.ts`)

```ts
export type PageData = {
  path: string;                 // must match routes.manifest.json
  template: TemplateName;
  seo: { title: string; description: string; primaryKeyword: string;
         secondaryKeywords: string[]; ogImage: string; noindex?: boolean };
  hero: { eyebrow: string; h1: string; sub: string; ctaLabel: string };
  answer: string;               // 40-60 words, direct answer, no fluff
  sections: SectionData[];      // typed by section component
  faqs: { q: string; a: string }[];   // 5-7, answers 40-80 words
  related: string[];            // paths, validated against manifest
  images: { src: string; alt: string; width: number; height: number }[];
  schema?: Record<string, unknown>[]; // extra JSON-LD beyond the defaults
  updated: string;              // ISO date
};
```

### Content rules

- **One primary keyword per page**, in H1, title, first 100 words, one H2 and the URL. No keyword stuffing.
- **Title:** under 60 characters, pattern `{Service} in Hyderabad | Websitter`. **Meta description:** 140-160 characters, ends with a soft CTA. All titles and descriptions unique across the site.
- **Exactly one H1.** Question-style H2s where natural (good for AEO).
- **AnswerBlock first:** 40-60 words that answer "what is it / what do you do / how much does it work" before anything else.
- **FAQs:** real buyer questions (cost, timeline, process, results, tools). Keep answers factual; do not promise rankings, leads or ROI.
- **Minimum length (visible text):** service pages 900 words, industry 800, location 700, package 600, hub 500, blog 1,200, legal as needed.
- **Voice:** direct, confident, plain English; short sentences; Hyderabad context where it is true and useful. No filler such as "in today's fast-paced digital world".
- **Banned in output:** lorem ipsum, TODO, "best in class", unverifiable superlatives, fake numbers.
- **Internal links:** every page links to its hub, 3 related pages, 1 package page (where relevant) and the contact CTA. Hubs link to every child. Use descriptive anchor text, not "click here".

---

## 8. SEO, AEO and GEO technical spec

### Head (every page)
Unique title and description, canonical (absolute, trailing slash), `robots` (index, follow), Open Graph + Twitter card with the page's own OG image, `theme-color` matching the site.

### Structured data (JSON-LD, valid and rendered in static HTML)

| Where | Schema |
|-------|--------|
| Sitewide | `Organization` + `WebSite` with stable `@id`s |
| Home, Contact, Location pages | `ProfessionalService` / `LocalBusiness` with `areaServed` (Hyderabad + the specific area). Add `address` **only** if the owner supplies a real public address; otherwise use service-area only and do not invent one |
| Service / Industry / Package pages | `Service` (provider = Organization, areaServed Hyderabad) |
| All pages except home | `BreadcrumbList` |
| Any page with an FAQ block | `FAQPage` (must match visible text exactly) |
| Blog posts | `Article` (author, datePublished, dateModified) |
| Hubs / indexes | `CollectionPage` + `ItemList` |

### AEO (answer engines) and GEO (generative engines)

- Direct answer block at the top; FAQ block at the bottom; clear definitions and step lists; tables for comparisons.
- Consistent brand facts everywhere: name **Websitter**, email `websitter.in@gmail.com`, phone/WhatsApp `63012 51516`, same description sentence. Put them in `src/content/site.ts` and use only from there.
- Publish `llms.txt` listing the main pages with one-line descriptions (low-cost and harmless; no ranking benefit is guaranteed).
- `robots.txt`: allow normal crawlers and the main AI crawlers; list the sitemap.
- Author/about pages with real, verifiable information only.

### Location pages: avoid the "doorway page" trap
Each location page needs its own angle: what kinds of businesses are in that area, which services suit them, area-specific questions in the FAQ. `scripts/check-content.ts` must fail if two location pages share more than 40 % of their text (use shingle/Jaccard comparison).

### Sitemap and crawl
`sitemap.xml` generated from the manifest at build (all indexable URLs, `lastmod` from page `updated`). `404.html` real status. No orphan pages: `check-links.ts` fails if any route has no inbound internal link. Footer and hubs guarantee this.

### Analytics and conversion tracking
Add GTM (container ID from env var `VITE_GTM_ID`) and GA4 through GTM. Events: `form_submit`, `whatsapp_click`, `phone_click`, `email_click`, each with the page path. Every form submission includes a hidden `source_page` field so leads are attributed in the Apps Script email.

---

## 9. Image and asset generation (Codex creates all of them)

Codex must produce every image itself. Two kinds:

### A. UI mockups, built in code, exported to images
Build them as React components in `src/components/mockups/` using the site's own tokens, render them with Playwright in `scripts/generate-images.ts`, and export as WebP (plus AVIF where it saves bytes).

Required mockup set (reused across many pages):
- Google Search ad result (text ad + sitelinks) and a Google Ads campaign dashboard
- Meta (Facebook/Instagram) feed ad, story ad and carousel ad
- Analytics / conversion-tracking dashboard, GTM tag overview
- Search results page showing a local pack (for local SEO and Google Business Profile)
- AI answer box mockup (for AEO/GEO and AI SEO pages)
- Social media content calendar and Instagram grid
- Email campaign layout and WhatsApp conversation
- Browser frames showing website layouts (business, e-commerce, landing page, real estate)
- CRM pipeline board and lead table
- Video thumbnails / storyboard strip (video and AI video pages)
- Invoice/GST filing dashboard style card (tax pages; generic UI, no real data)

Rules: use **generic, stylised UI**. Do not copy official logos, trademarked icons or real brand interfaces pixel-for-pixel. All text in mockups is dummy copy clearly about a fictional business, and no real client data or screenshots of private accounts.

### B. Line-art illustrations
Use the supplied illustration (people at a table with gears, charts and laptops) as the **style reference**: monochrome outlines, solid black fills for people and shapes, no gradients, transparent background. Create one per hub and per major service as clean SVG, black on transparent so it fits the off-white and black sections, optionally with a single lime accent shape taken from the existing palette.

### C. Open Graph cards
1200x630, one per page, generated from the page's H1 using the site's tokens (black card, lime accent, Space Grotesk).

### Technical rules for all images
- Output WebP (and AVIF), sizes 640 / 1024 / 1600 wide via `srcset`; each file under 100 KB where possible.
- Always `width` and `height` attributes, descriptive `alt` text (what it shows, not keyword stuffing), `loading="lazy"` except the first visible image (`fetchpriority="high"`).
- Naming: `{page-slug}-{what-it-shows}.webp`, for example `google-ads-agency-search-ad-mockup.webp`.
- Store sources in `src/components/mockups/` so images can be regenerated with `npm run images`.
- Existing portfolio/logo images: resize `profileimage.jpg` to at most 1200 px on the long side, convert the large PNGs to WebP, and delete the 16 unused local images after checking they are unreferenced.

---

## 10. Phases

Each phase lists **tasks** and a **gate** (what must be true to move on).

### Phase 0: Safety net and cleanup
**Tasks**
1. Create a branch `feat/site-expansion`. Add Playwright and capture baseline screenshots of `/` at 375, 768 and 1440 px (`npm run test:visual`).
2. Fix broken encoding in visible copy and meta tags (`â€”` to `—`, `â‚¹` to `₹`, `â€¢` to `•`, `Â©` to `©`). Ensure files are saved as UTF-8 and `<meta charset="utf-8">` is first in the head.
3. Remove runtime logo conversion and the `/api/save-image` call. Use the already created PNG logos directly. Delete the Vite dev middleware that writes to `public/images`.
4. Optimise images (section 9 rules); add width/height and lazy loading to portfolio images; keep the look identical.
5. Contact form: keep `no-cors`, but add a hidden `source_page` field. Provide an updated Apps Script that HTML-escapes every submitted value before building the email. Fix `.env.example` (comment and variable on separate lines).
6. Accessibility quick wins that do not change visuals: make the bouncing arrow a real `<button>` with an accessible name, respect `prefers-reduced-motion` for marquee/carousel, stop the wheel handler from blocking vertical page scroll.
7. Replace placeholder social links (`#`) with real URLs from the owner, or remove them.
8. Rename `package.json` `name` to `websitter`.

**Gate:** visual test = zero diff on `/`; `npm run lint` and `npm run build` pass; no mojibake anywhere (`grep -R "â€" src public index.html` returns nothing).

### Phase 1: Foundation (routing, prerender, shell)
**Tasks**
1. Create the folder structure from section 4 (empty folders get a `.gitkeep`). Move existing components with `git mv`.
2. Add `routes.manifest.json` and a typed loader `src/content/routes.ts`. Generate React Router routes from it. Unknown paths render the existing 404 design.
3. Build `entry-client`, `entry-server`, `scripts/prerender.ts`, and the new build command (section 3). Add `Head.tsx` with the head spec from section 8.
4. Build `PageShell` (existing nav + grid background + extended footer). Add the **Services** nav item and footer link columns.
5. Wire a sitewide `Organization` + `WebSite` JSON-LD and the home page's `ProfessionalService` schema (home keeps its look).
6. Add `src/content/site.ts` as the only source of brand facts.
7. Add GTM loader (env-driven) and the four conversion events.

**Gate:** `dist/index.html` for `/` contains the real home page text (not an empty div); a deliberately created test route prerenders to `dist/test/index.html` with its own title/canonical; no hydration warnings in the browser console; visual test still zero diff.

### Phase 2: Templates and section library
**Tasks**
1. Extract section components from the existing UI (section 5, rule 1). Build all sections in section 6.
2. Build all templates with typed data (`PageData`).
3. Build **one sample page per template** with real, final-quality copy: Google Ads Agency (ServicePage), Digital Marketing hub (HubPage), Google Ads Packages (PackagePage), Real Estate Marketing (IndustryPage), Hitech City (LocationPage), a legal page, and one blog post.
4. Write `scripts/check-seo.ts`, `check-links.ts`, `check-content.ts` (rules in sections 7-8) and add `npm run check:all`.
5. Write `docs/CONTENT_GUIDELINES.md` and `docs/QA_CHECKLIST.md` from this file.

**Gate (owner review):** the 7 sample pages look like they belong to the same site as the home page at all three widths, pass `check:all`, and the owner approves. **Stop and wait for approval before mass-producing pages.**

### Phase 3: Image and mockup system
**Tasks**
1. Build all mockup components (section 9A) and the line-art SVG set (9B).
2. Build `scripts/generate-images.ts` and the OG card generator (9C). Add `npm run images`.
3. Generate the images for the 7 sample pages and wire them in with `srcset`, alt text and dimensions.
4. Create the shared image map `src/content/shared/images.ts` so each page picks its mockup by key.

**Gate:** images regenerate from one command; every image has alt, width, height; sample pages score 90+ on mobile Lighthouse performance with images in place.

### Phase 4: P1 pages (38 pages)
Build in batches of **8-10 pages**, one commit per batch, run `check:all` after each batch.

- Batch 4.1: Core P1 (about, contact, services hub, packages hub, portfolio, free audit, blog index, privacy, terms).
- Batch 4.2: Digital marketing hub + Google Ads, Meta Ads, lead generation, social media marketing/management.
- Batch 4.3: SEO pages: best SEO agency, local SEO, AI SEO, AEO, GEO.
- Batch 4.4: Website hub + designing, development, e-commerce, custom development, landing pages.
- Batch 4.5: Video, AI video, logo and branding, custom CRM, Digital Growth Partnership.
- Batch 4.6: P1 package pages and P1 industry pages (real estate, IT and SAP training).

**Gate:** all P1 pages prerender, pass `check:all`, appear in the sitemap, and are linked from nav/footer/hubs.

### Phase 5: P2 pages (46 pages)
Same method, batches of 8-10, grouped by pillar (remaining digital marketing, website services, creative, business solutions including tax filing hub and children, remaining packages and industries, the 2 index hubs, 7-8 location pages, case studies/testimonials/FAQs/refund/HTML sitemap).

**Gate:** same as Phase 4, plus location-page similarity check under 40 %.

### Phase 6: P3 pages (18 pages) and blog starter
Remaining P3 pages. Then 6 starter blog posts (1,200+ words each), each linking to 2+ service pages, for example: Google Ads cost in Hyderabad, SEO vs Google Ads for local businesses, what AEO and GEO mean for small businesses, how to track leads from Meta Ads, how much a business website costs in India, GST registration basics for new businesses.

**Gate:** all manifest routes exist; zero orphan pages.

### Phase 7: SEO / AEO / GEO layer
**Tasks**
1. Generate `sitemap.xml` with page update dates, finalise `robots.txt` and generate `llms.txt` from the route manifest.
2. Validate all prerendered JSON-LD and confirm FAQ, location and article schema matches page data.
3. Internal-link audit: hub to children, child to hub, related links, footer coverage. Fix thin spots.
4. Add `site.webmanifest`, use the existing SVG favicon properly with a PNG fallback.
5. Prepare a Search Console submission checklist for the owner (verify domain, submit sitemap, request indexing for P1 pages) and a Google Business Profile checklist.

**Gate:** content, SEO, link, schema and SEO asset checks pass; sitemap and `llms.txt` contain every indexable route.

### Phase 8: QA, performance, accessibility, launch
**Tasks**
1. Lighthouse on 10 representative pages (one per template), mobile: Performance 90+, Accessibility 95+, SEO 100, Best Practices 95+. LCP under 2.5 s, CLS under 0.1.
2. Accessibility: keyboard navigation, focus rings, colour contrast on the small grey mono labels, reduced motion, alt text.
3. Cross-browser check (Chrome, Safari, Firefox) and real-device widths 360-1440.
4. Form end-to-end test on 3 different pages (lead email arrives with `source_page`).
5. Final visual regression on `/`; confirm no design drift on new pages.
6. Deploy to a preview URL, owner review, then production. Keep `docs/PROGRESS.md` complete.

**Gate:** all targets met, owner sign-off, production deploy, sitemap submitted.

---

## 11. Route manifest (108 routes after adding the starter articles and index hubs)

Priority: P1 build before launch, P2 first 30-60 days, P3 later. The `/` route already exists and is only wired into the new system, not rebuilt.

### Core (12)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Home | `/` | HomePage (EXISTING - do not rebuild) | - | P1 |
| 2 | About Websitter | `/about-us/` | AboutPage | `/` | P1 |
| 3 | Contact Us | `/contact-us/` | ContactPage | `/` | P1 |
| 4 | All Services | `/services/` | HubPage | `/` | P1 |
| 5 | Pricing & Packages | `/packages/` | HubPage | `/` | P1 |
| 6 | Free Digital Audit (lead magnet) | `/free-digital-audit/` | AuditLandingPage | `/` | P1 |
| 7 | Portfolio | `/portfolio/` | PortfolioPage | `/` | P1 |
| 8 | Case Studies | `/case-studies/` | CaseStudyIndexPage | `/` | P2 |
| 9 | Client Testimonials | `/testimonials/` | CoreInfoPage | `/` | P2 |
| 10 | FAQs | `/faqs/` | FaqIndexPage | `/` | P2 |
| 11 | Blog | `/blog/` | BlogIndexPage | `/` | P1 |
| 12 | Careers | `/careers/` | CoreInfoPage | `/` | P3 |

### Digital Marketing (24)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Digital Marketing Agency (hub) | `/digital-marketing-agency-in-hyderabad/` | HubPage | `/` | P1 |
| 2 | Google Ads Agency | `/google-ads-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 3 | PPC Management Company | `/ppc-management-company-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 4 | Meta Ads (Facebook & Instagram) Agency | `/meta-ads-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 5 | Best Lead Generation Company | `/best-lead-generation-company-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 6 | Performance Marketing Agency | `/performance-marketing-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 7 | Social Media Marketing Agency | `/social-media-marketing-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 8 | Social Media Management Company | `/social-media-management-company-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 9 | Best SEO Agency | `/best-seo-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 10 | Best Local SEO Services | `/best-local-seo-services-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 11 | Google Business Profile Optimization | `/google-business-profile-optimization-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 12 | Technical SEO Services | `/technical-seo-services-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 13 | E-commerce SEO Services | `/ecommerce-seo-services-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 14 | AI SEO Agency | `/ai-seo-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 15 | AEO - Answer Engine Optimization | `/answer-engine-optimization-aeo-services/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 16 | GEO - Generative Engine Optimization | `/generative-engine-optimization-geo-services/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P1 |
| 17 | Content Marketing Agency | `/content-marketing-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 18 | Email Marketing Services | `/email-marketing-services-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 19 | WhatsApp Marketing Services | `/whatsapp-marketing-services-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 20 | Influencer Marketing Agency | `/influencer-marketing-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P3 |
| 21 | YouTube Ads Agency | `/youtube-ads-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P3 |
| 22 | LinkedIn Ads Agency | `/linkedin-ads-agency-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P3 |
| 23 | Conversion Rate Optimization | `/conversion-rate-optimization-services-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P2 |
| 24 | Online Reputation Management | `/online-reputation-management-in-hyderabad/` | ServicePage | `/digital-marketing-agency-in-hyderabad/` | P3 |

### Website Services (14)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Website Development (hub) | `/website-development-company-in-hyderabad/` | HubPage | `/` | P1 |
| 2 | Website Designing Company | `/website-designing-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P1 |
| 3 | Web Development Company | `/web-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P1 |
| 4 | E-commerce Website Development | `/e-commerce-website-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P1 |
| 5 | Custom Web Development | `/custom-web-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P1 |
| 6 | Landing Page Design | `/landing-page-design-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P1 |
| 7 | WordPress Development | `/wordpress-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 8 | Shopify Development | `/shopify-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 9 | Web Application Development | `/web-application-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 10 | UI/UX Design Company | `/ui-ux-design-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 11 | Website Redesign Services | `/website-redesign-services-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 12 | Website Maintenance & Support | `/website-maintenance-services-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 13 | Real Estate Website Development | `/real-estate-website-development-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P2 |
| 14 | Mobile App Development | `/mobile-app-development-company-in-hyderabad/` | ServicePage | `/website-development-company-in-hyderabad/` | P3 |

### Video & Creative (10)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Video Production Company | `/video-production-company-in-hyderabad/` | ServicePage | `/services/` | P1 |
| 2 | AI Video Production | `/ai-video-production-company-in-hyderabad/` | ServicePage | `/services/` | P1 |
| 3 | Corporate Video Production | `/corporate-video-production-in-hyderabad/` | ServicePage | `/services/` | P2 |
| 4 | Reels & Short Video Production | `/reels-and-short-video-production-in-hyderabad/` | ServicePage | `/services/` | P2 |
| 5 | Motion Graphics & Animation | `/motion-graphics-and-animation-company-in-hyderabad/` | ServicePage | `/services/` | P2 |
| 6 | Logo Design & Branding | `/logo-design-and-branding-company-in-hyderabad/` | ServicePage | `/services/` | P1 |
| 7 | Graphic Design Services | `/graphic-design-services-in-hyderabad/` | ServicePage | `/services/` | P2 |
| 8 | Ad Creative Design | `/ad-creative-design-services-in-hyderabad/` | ServicePage | `/services/` | P2 |
| 9 | Product Photography | `/product-photography-services-in-hyderabad/` | ServicePage | `/services/` | P3 |
| 10 | AI Content Creation | `/ai-content-creation-services/` | ServicePage | `/services/` | P2 |

### Business Solutions (10)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Custom CRM Development | `/custom-crm-development-company-in-hyderabad/` | ServicePage | `/services/` | P1 |
| 2 | Domain Registration | `/domain-registration-services-in-india/` | ServicePage | `/services/` | P2 |
| 3 | Web Hosting & Setup | `/web-hosting-services-in-hyderabad/` | ServicePage | `/services/` | P3 |
| 4 | Tax Filing Services (hub) | `/tax-filing-services-in-hyderabad/` | HubPage | `/services/` | P2 |
| 5 | GST Registration & Filing | `/gst-registration-and-filing-services-in-hyderabad/` | ServicePage | `/tax-filing-services-in-hyderabad/` | P2 |
| 6 | Income Tax Return (ITR) Filing | `/income-tax-return-filing-services-in-hyderabad/` | ServicePage | `/tax-filing-services-in-hyderabad/` | P2 |
| 7 | Company Registration | `/company-registration-services-in-hyderabad/` | ServicePage | `/services/` | P3 |
| 8 | AI Chatbot Development | `/ai-chatbot-development-company-in-hyderabad/` | ServicePage | `/services/` | P2 |
| 9 | Business Automation Services | `/business-automation-services-in-hyderabad/` | ServicePage | `/services/` | P3 |
| 10 | Digital Growth Partnership (custom) | `/digital-growth-partnership/` | PackagePage | `/services/` | P1 |

### Packages (6)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Google Ads Packages | `/packages/google-ads-packages/` | PackagePage | `/packages/` | P1 |
| 2 | Meta Ads Packages | `/packages/meta-ads-packages/` | PackagePage | `/packages/` | P1 |
| 3 | Social Media Management Packages | `/packages/social-media-management-packages/` | PackagePage | `/packages/` | P2 |
| 4 | Website Development Packages | `/packages/website-development-packages/` | PackagePage | `/packages/` | P1 |
| 5 | Website + Advertising Packages | `/packages/website-and-ads-packages/` | PackagePage | `/packages/` | P1 |
| 6 | Custom Growth Partnership Plans | `/packages/custom-growth-partnership/` | PackagePage | `/packages/` | P2 |

### Industries (11)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Real Estate Marketing | `/digital-marketing-for-real-estate-in-hyderabad/` | IndustryPage | `/industries/` | P1 |
| 2 | IT & SAP Training Institutes | `/digital-marketing-for-it-training-institutes-in-hyderabad/` | IndustryPage | `/industries/` | P1 |
| 3 | EXIM / Export-Import Businesses | `/digital-marketing-for-exim-businesses-in-india/` | IndustryPage | `/industries/` | P2 |
| 4 | AV Equipment & Event Rental | `/digital-marketing-for-event-and-av-rental-companies-in-hyderabad/` | IndustryPage | `/industries/` | P2 |
| 5 | Event Planners & Wedding Planners | `/digital-marketing-for-event-planners-in-hyderabad/` | IndustryPage | `/industries/` | P2 |
| 6 | Healthcare & Clinics | `/digital-marketing-for-healthcare-in-hyderabad/` | IndustryPage | `/industries/` | P2 |
| 7 | Education & Coaching Institutes | `/digital-marketing-for-education-in-hyderabad/` | IndustryPage | `/industries/` | P2 |
| 8 | Restaurants & Cafes | `/digital-marketing-for-restaurants-in-hyderabad/` | IndustryPage | `/industries/` | P3 |
| 9 | Startups & SaaS | `/digital-marketing-for-startups-in-hyderabad/` | IndustryPage | `/industries/` | P3 |
| 10 | Interior Designers & Builders | `/digital-marketing-for-interior-designers-in-hyderabad/` | IndustryPage | `/industries/` | P3 |
| 11 | Industries We Serve (index) | `/industries/` | HubPage | `/services/` | P2 |

### Locations (GEO) (11)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Hitech City | `/digital-marketing-agency-in-hitech-city/` | LocationPage | `/areas-we-serve/` | P2 |
| 2 | Gachibowli | `/digital-marketing-agency-in-gachibowli/` | LocationPage | `/areas-we-serve/` | P2 |
| 3 | Madhapur | `/digital-marketing-agency-in-madhapur/` | LocationPage | `/areas-we-serve/` | P2 |
| 4 | Kondapur | `/digital-marketing-agency-in-kondapur/` | LocationPage | `/areas-we-serve/` | P3 |
| 5 | Kukatpally | `/digital-marketing-agency-in-kukatpally/` | LocationPage | `/areas-we-serve/` | P2 |
| 6 | Secunderabad | `/digital-marketing-agency-in-secunderabad/` | LocationPage | `/areas-we-serve/` | P2 |
| 7 | Banjara Hills | `/digital-marketing-agency-in-banjara-hills/` | LocationPage | `/areas-we-serve/` | P3 |
| 8 | Jubilee Hills | `/digital-marketing-agency-in-jubilee-hills/` | LocationPage | `/areas-we-serve/` | P3 |
| 9 | Ameerpet | `/digital-marketing-agency-in-ameerpet/` | LocationPage | `/areas-we-serve/` | P3 |
| 10 | Telangana & India (state-level) | `/digital-marketing-agency-in-telangana/` | LocationPage | `/areas-we-serve/` | P3 |
| 11 | Areas We Serve in Hyderabad (index) | `/areas-we-serve/` | HubPage | `/` | P2 |

### Legal & Utility (4)

| # | Page | Path | Template | Parent | Pri |
|---|------|------|----------|--------|-----|
| 1 | Privacy Policy | `/privacy-policy/` | LegalPage | `/` | P1 |
| 2 | Terms & Conditions | `/terms-and-conditions/` | LegalPage | `/` | P1 |
| 3 | Refund Policy | `/refund-policy/` | LegalPage | `/` | P2 |
| 4 | HTML Sitemap | `/sitemap/` | HtmlSitemapPage | `/` | P2 |

---

## 12. Definition of done for every page

- [ ] Route exists in the manifest; data file exists in the right `content/pages/` folder
- [ ] Prerendered to `dist/<path>/index.html` with full visible content
- [ ] Unique title (under 60) and description (140-160); one H1; canonical correct
- [ ] AnswerBlock present; 5-7 FAQs; word count meets the minimum
- [ ] JSON-LD valid (Breadcrumb + page-type schema + FAQ if present)
- [ ] Links to hub, 3 related pages, contact CTA; at least one inbound link from elsewhere
- [ ] Every image has alt, width, height; below-the-fold images lazy-loaded
- [ ] Looks identical in style to the home page at 375 / 768 / 1440 px
- [ ] No invented facts, prices, clients or reviews; `check:all` passes

---

## 13. Information Codex needs from the owner (do not guess)

Create `docs/OWNER_INPUTS.md` listing these and use clearly marked neutral copy until supplied:

1. Real public business address, or confirmation that Websitter is service-area only (decides `address` in schema).
2. Real social profile URLs (Instagram, LinkedIn, X, YouTube, Facebook).
3. Google Business Profile link, if any.
4. GTM container ID, GA4 ID, Search Console verification.
5. Approved case studies and testimonials (client name permission, real results). Until then, use only the portfolio items that are real and linked.
6. Confirmation of how tax filing and company registration are delivered (in-house or via a partner CA/professional).
7. Whether mobile app development and product photography are actually offered (these were added as suggestions; delete the pages if not).
8. Final decision on hosting provider (for `_redirects`/`_headers`) and the production domain setup (`websitter.in`, no `www`).
9. Owner-approved Privacy, Terms and Refund text, or approval to publish standard drafts.

---

## 14. Working agreement for Codex

- One phase at a time, one batch per commit, with a clear commit message (`feat(pages): batch 4.2 digital marketing P1`).
- After each batch update `docs/PROGRESS.md` with what was built, what checks passed, and anything that needs the owner.
- If any task would change the existing design, **stop and ask** instead of improvising.
- Prefer fixing templates over editing individual pages, so improvements apply to all pages at once.
