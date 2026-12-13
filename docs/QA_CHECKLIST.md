# Websitter page QA checklist

Run `npm run check:all`, `npm run lint`, `npm run build` and `npm run test:visual` for the Phase 2 sample gate.

## Content and SEO

- [ ] Route exists in `md files/routes.manifest.json` and has a unique title and description.
- [ ] One H1; primary phrase appears in the H1, opening content and a section heading.
- [ ] The direct answer is 40–60 words and precedes the page detail.
- [ ] Template word count and FAQ count/answer length meet the content rules.
- [ ] Claims, prices, legal language, location facts and business details are verified or clearly qualified.
- [ ] Related routes exist; internal links use clear text and the page has an inbound link.
- [ ] Canonical, robots, Open Graph and JSON-LD reflect the page and visible content.

## Design and accessibility

- [ ] Review the page at 375, 768 and 1440 px.
- [ ] Check representative routes for horizontal overflow at 360, 375, 768, 1024 and 1440 px.
- [ ] Check for horizontal overflow, clipped headings, broken tables and awkward mobile wrapping.
- [ ] Verify keyboard focus, link purpose, accordion operation and reduced-motion behaviour.
- [ ] Check small grey mono label contrast on light backgrounds; aim for at least 4.5:1.
- [ ] Check image alt text and dimensions; do not use decorative images to carry required copy.
- [ ] Confirm the shared navigation, footer, contact action and grid background remain consistent.

## Build and launch

- [ ] `npm run check:all` passes without warnings.
- [ ] `npm run lint` and `npm run build` pass.
- [ ] Visual screenshots pass at all three viewport widths.
- [ ] Run Lighthouse for ten representative templates and confirm the Phase 8 mobile targets.
- [ ] Check Chrome, Safari and Firefox plus physical-device widths before launch.
- [ ] Run `npm run test:cross-browser` for Firefox and WebKit keyboard/responsive checks.
- [ ] Static output contains the route, metadata, sitemap entry and Cloudflare Pages files.
- [ ] `npm run check:schema` passes for all prerendered routes; FAQ, location and article structured data matches visible page data.
- [ ] `npm run check:seo-assets` confirms sitemap and `llms.txt` coverage, `lastmod`, robots sitemap URL, manifest icons and favicon.
- [ ] Review the generated `dist/sitemap.xml`, `dist/llms.txt`, `dist/robots.txt` and `dist/site.webmanifest` before release.
- [ ] Update `progress-tracker.md`, then commit and push the completed phase batch.
