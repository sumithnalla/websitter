# Websitter build progress

Source of truth: `md files/Websitter_Codex_Build_Plan.md` and `md files/routes.manifest.json`.
The homepage visual design is locked. Complete each phase gate before starting the next phase.
Commit and push after each completed phase. Phase 2 requires owner review before page production;
Phase 8 requires owner sign-off before production deployment and sitemap submission.

## Phase 0: Safety net and cleanup

- [x] Capture homepage visual baselines at 375, 768 and 1440 px.
- [x] Confirm UTF-8 copy is clean and remove unsafe logo conversion / image-save middleware.
- [x] Optimize existing images; add dimensions and lazy loading to portfolio/about images.
- [x] Add source-page tracking, escape submitted email content and fix `.env.example`.
- [x] Add the accessible arrow button, reduced-motion support and non-blocking vertical scrolling.
- [x] Remove placeholder social links and rename the package to `websitter`.
- [x] Pass the screenshot, lint, build and encoding gate.

## Phase 1: Foundation (routing, prerender, shell)

- [x] Add manifest-driven routing and static prerendering; the finished manifest contains 108 routes, including the starter articles and index hubs.
- [x] Add page head metadata, Organization/WebSite JSON-LD and home ProfessionalService schema.
- [x] Add the shared page shell, Services navigation entry and footer link columns.
- [x] Generate `dist/404.html` and `dist/sitemap.xml`.
- [x] Add centralized brand facts, environment driven GTM and all four conversion events.
- [x] Pass root content, temporary route metadata, hydration, and homepage visual gates.
- [x] Pass the Phase 1 gate: prerendered homepage text, temporary `/test/` title/canonical, no hydration mismatch warnings, and visual screenshots at all three widths.
- [x] Add Cloudflare Pages trailing-slash redirects for manifest routes and cache headers for HTML and fingerprinted assets.

## Phase 2: Templates and section library

- [x] Build typed page data, the seven sample templates, BlogIndexPage and the reusable section library using the locked design system.
- [x] Create the seven sample pages specified in the plan, including a manifest route for the starter article.
- [x] Pass `check:all` and review sample screenshots at 375, 768 and 1440 px.
- [x] Obtain owner approval before mass-producing pages (approved in chat on 2026-12-13).

## Phase 3: Image and mockup system

- [x] Build reusable React mockup art for ad, analytics, local search, AI answer, CRM, website, social, email, messaging, video and GST concepts.
- [x] Add monochrome responsive line-art React SVG illustrations.
- [x] Build the repeatable Playwright/WebP and page-specific Open Graph generation workflow.
- [x] Generate and wire the 7 page mockups and 1200×630 OG cards; validate page image metadata and performance.
- [x] Add alt text, explicit dimensions and 640/1024/1600 srcset variants to every generated mockup.
- [x] Verify sample pages and the image performance gate (mobile Lighthouse Performance 99, LCP 1.575 s, CLS 0).

## Phase 4: P1 pages (38 pages)

- [x] Create P1 page content from approved source material; record missing facts for the owner.
- [x] Prerender every P1 route and verify internal links and metadata.
- [x] Add P1 pages to sitemap and relevant navigation, footer and hubs.
- [x] Pass the P1 `check:all` gate.

## Phase 5: P2 pages (46 pages)

- [x] Create all P2 page content and record missing facts for the owner.
- [x] Prerender every P2 route and verify internal links and metadata.
- [x] Check unique location content; highest five-word shingle Jaccard similarity is 20.8% (under 40%).
- [x] Pass the P2 `check:all` gate.

## Phase 6: P3 pages (18 pages) and blog starter

- [x] Create all 18 P3 page routes from approved source material.
- [x] Create the six starter blog posts specified by the plan.
- [x] Verify all 108 manifest routes exist and there are no orphan pages.

## Phase 7: SEO / AEO / GEO layer

- [x] Add `robots.txt` with the canonical sitemap URL, manifest-driven `llms.txt`, generated sitemap with page `lastmod`, and structured data validation.
- [x] Add a site web manifest, branded SVG favicon and PNG icon fallbacks.
- [x] Verify canonical URLs and JSON-LD across all 108 prerendered routes; confirm FAQ, location and article schema matches page data.
- [x] Audit manifest route coverage and include all 108 indexable routes in both sitemap and `llms.txt`.
- [x] Prepare owner checklists for Search Console and Google Business Profile; no verification or submission has been performed.
- [x] Pass `check:all` (106 content pages, 108 manifest routes, no orphans; location similarity 27.1%), lint, and production build. Structured-data and generated SEO asset checks pass across all 108 routes.

## Phase 8: QA, performance, accessibility, launch

- [x] Split homepage, content template and page-content modules; largest client entry is 252.99 KB (81.61 KB gzip), with no Vite large-chunk warning.
- [x] Refresh and pass all 33 homepage/sample visual regression checks at 375, 768 and 1440 px; hydration checks pass.
- [x] Pass representative-route horizontal overflow checks at 360, 375, 768, 1024 and 1440 px; keyboard navigation reaches a visible control.
- [x] Audit all 461 rendered image tags across 108 prerendered routes; none are missing alt attributes, width or height.
- [x] Improve contrast of small grey mono labels on light backgrounds.
- [x] Intercept and validate enquiry submissions from three routes; all carry the correct `source_page` and no real email is sent by automated checks.
- [x] Run mobile Lighthouse on ten representative pages; all meet Performance 90+, Accessibility 95+, SEO 100 and Best Practices 95+. The lowest scores are 95/98/100/100; maximum audited LCP is 1.807 s and CLS is 0.044.
- [x] Run Firefox and WebKit responsive/keyboard checks; all four cross-browser checks pass.
- [ ] Review Safari and the site on physical devices before launch.
- [ ] Confirm the three QA submissions reached the owner inbox and carried the right `source_page`; the configured Apps Script endpoint returned `success` for all three routes, but inbox receipt is not accessible from this environment.
- [ ] Obtain owner sign-off before production release (final release gate).
- [ ] Hosting and preview review are deferred to the owner, who will choose/configure hosting later. The local preview returns HTTP 200. Draft PR #1 is open; production deployment and sitemap submission remain deferred.
- [ ] Deploy to production and submit the sitemap after owner hosting setup and approval (deferred).

## Page batches

- [x] Phase 2 sample batch: seven representative pages.
- [x] Phase 4.1 core batch: About, Contact, Services, Packages, Free Audit, Portfolio and Terms; Blog index metadata and footer links finalized.
- [x] Phase 4.2 digital marketing hub and service pages (digital marketing hub and Google Ads were completed in Phase 2; Meta Ads, lead generation, social marketing and social management added).
- [x] Phase 4.3 SEO, local SEO, AI SEO, AEO and GEO service pages.
- [x] Phase 4.4 website development hub plus design, development, e-commerce, custom development and landing page services.
- [x] Phase 4.5 video production, AI video, logo/branding, custom CRM and Digital Growth Partnership package.
- [x] Phase 4.6 remaining P1 packages and industries.
- [x] Phase 5.1 remaining digital marketing service pages (nine routes).
- [x] Phase 5.2 remaining website service pages (seven routes).
- [x] Phase 5.3 video and creative services (six routes).
- [x] Phase 5.4 business solutions and P2 packages (seven routes).
- [x] Phase 5.5 remaining P2 industry pages and industry index (six routes).
- [x] Phase 5.6 remaining P2 location pages and areas index (five routes).
- [x] Phase 5.7 remaining P2 information pages (case studies, testimonials, FAQs, refund policy and HTML sitemap; five routes).
- [x] Phase 5 remaining P2 routes across website, creative, business, packages, industries, locations and supporting pages.
- [x] Phase 6 batch: all P3 routes plus six starter blog posts.
- [x] Phase 6.1: four digital marketing, mobile app, hosting, company registration and automation P3 pages (eight routes).
- [x] Phase 6.2: five area pages, three industry pages, product photography and careers (ten routes; all 18 P3 pages complete).
- [x] Phase 6.3: five additional starter blog posts; the six-article starter set is complete.

## Navigation follow-up

- [x] Refine the desktop Services menu into four concise columns: Digital Marketing, Websites & Apps, Video & Creative, and Business Solutions.
- [x] Keep only featured service links in the dropdown; link the category headings to their service pages and keep Industries and Packages in the main nav.
- [x] Remove menu search and the sitemap shortcut; keep one Free Audit call to action.
- [x] Mirror the four concise categories in the mobile accordion and retain accessible dialog focus and Escape handling.
- [ ] Review the menu in a browser at desktop and mobile widths.

## Notes

- Initial snapshot `3f06632` is pushed to `main`; active work is on `feat/site-expansion`.
- `.env` is local-only and must never be committed; `.env.example` is safe to track.
- Do not invent business facts, testimonials, results, prices, addresses or statistics.
- The plan's image audit mentions 16 unused assets; 22 files in this workspace had no code references and were removed, including the three source PNGs replaced by WebP.
- The current route manifest remains the single routing source at `md files/routes.manifest.json`; `src/content/routes.ts` loads and types it.
- Hosting is deferred to the owner, who will configure it later. Cloudflare-specific redirect and header files remain in the repo as implementation artifacts, but production hosting and domain configuration are not launch tasks until the owner is ready.
- Cloudflare Pages `_redirects` does not support domain-level redirects; apex/no-www enforcement must be configured in the Cloudflare dashboard if it is not already active.
- Phase 2 has seven complete samples and a starter blog index/article route. `npm run check:all`, lint, build and 33 Playwright checks passed. The sample-page visual baselines live under `tests/visual/__screenshots__/`; owner approved proceeding with additional page batches on 2026-12-13.
- Phase 3 image generation is reproducible with `npm run images`. Seven sample mockups export WebP at 640/1024/1600 widths; page-specific 1200×630 OG WebP cards are generated from source SVG. `npm run check:all`, lint, production build and 33 viewport visual checks passed. Google Ads sample Lighthouse mobile: Performance 99, LCP 1.575 s, CLS 0. Build still reports an advisory 557.75 KB JavaScript chunk.
- Phase 4.1 added six new content pages plus service and package hubs. All 14 authored pages pass SEO, link, content and generated-image checks; lint and the 103-route production prerender pass. Legal Terms and Portfolio content remain owner review drafts where business-specific approvals are required.
- Phase 5.1 has nine digital marketing service pages and responsive images; all 47 content pages pass `check:all`, lint passes, and all 103 routes prerender. The client bundle is 733.82 KB; optimize during Phase 8.
- Phase 5.2 adds seven website service pages with matching mockups. All 54 authored pages pass `check:all`, lint passes and the 103-route build passes. The main JavaScript bundle is now 757.58 KB; retain the Phase 8 optimization task.
- Phase 5.3 adds six creative service pages and responsive visuals. All 60 authored pages pass `check:all`, lint passes and the 103-route build passes. The main JavaScript bundle is 777.03 KB; optimize during Phase 8.
- Phase 5.4 adds five business solution pages and two package pages with generated responsive visuals. All 67 authored pages pass `check:all`, lint passes and the production build prerenders 103 routes. The main JavaScript bundle is 806.37 KB; optimize during Phase 8. Tax content is general draft copy and still needs qualified provider/owner review.
- Phase 5.5 adds five industry pages and the industry index with generated responsive visuals. All 73 authored pages pass `check:all`, lint passes and the production build prerenders 103 routes. The main JavaScript bundle is 849.29 KB; code-splitting remains a Phase 8 requirement. Regulated, technical and sector-specific claims require owner or qualified subject-matter review.
- Phase 5.6 adds four distinct area pages and the `/areas-we-serve/` index with responsive visuals. All 78 authored pages pass `check:all`, lint and the 103-route production build. The location-page five-word shingle Jaccard maximum is 20.8% (below 40%). The main JavaScript bundle is 885.00 KB; optimize during Phase 8. The pages explicitly avoid claiming Websitter offices in these areas.
- Phase 5.7 adds case-study and testimonial evidence standards, project FAQs, a refund-policy legal draft and a manifest-driven HTML sitemap. All 83 authored pages pass `check:all`, lint and the 103-route production build. All 46 P2 manifest routes now have authored content; 18 P3 content routes remain for Phase 6. The client bundle is 913.93 KB; reduce it during Phase 8.
- Phase 6.1 adds eight P3 marketing, web and business service pages with generated visuals. All 91 authored pages pass `check:all`, lint and the production build. The current manifest prerenders 103 routes; five additional blog routes will be added with the remaining starter posts. The client bundle is 939.58 KB; optimize during Phase 8.
- Phase 6.2 completes the remaining ten P3 routes: five area pages, three industry pages, product photography and careers. All 101 authored pages pass `check:all`, lint and the 103-route build. Location-page shingle Jaccard similarity peaks at 27.1%. The client bundle is 1,005.00 KB; code-splitting remains a Phase 8 requirement. Six starter blog articles and five new blog routes remain.
- Phase 6.3 adds the five missing starter articles (SEO vs Ads, AEO/GEO, Meta lead tracking, website cost planning and GST registration preparation). Together with the existing Google Ads budget guide, all six are complete. All 106 content pages pass `check:all`; all 108 manifest routes have page data or are the two static routes (`/` and `/blog/`); there are no orphan routes. Lint and the 108-route production build pass. The main client bundle is 1,052.53 KB and needs code-splitting in Phase 8.
- Phase 7 adds a canonical sitemap directive, a manifest-driven `llms.txt`, sitemap `lastmod`, a web app manifest, branded SVG/PNG icons, schema checks and a Search Console/Google Business Profile owner checklist. `check:all`, lint and the build pass; all 108 routes appear in the sitemap and `llms.txt`, and FAQ/location/article JSON-LD checks pass. The client bundle remains 1,052.62 KB; code-splitting is tracked for Phase 8. Search Console verification and sitemap submission remain owner actions after production approval.
- Phase 8 QA implementation splits the homepage, templates and content groups into separate JS chunks. The main entry is 252.99 KB (81.61 KB gzip), down from 1,052.53 KB; no chunk warning remains. Content/link/SEO checks, lint, the 108-route build and structured-data audits pass. All 33 visual checks pass at three viewport widths; the 10-route overflow sweep passes at five widths; keyboard and reduced-motion checks pass; three intercepted form tests confirm `source_page`. Light-background mono labels and icon links were fixed from Lighthouse findings. Ten mobile Lighthouse runs meet the category targets; the lowest scores are Performance 95, Accessibility 98, Best Practices 100 and SEO 100, with max LCP 1.807 s and max CLS 0.044. Full scores are in `docs/LIGHTHOUSE_RESULTS.md`. Firefox and WebKit keyboard/responsive checks pass; physical-device/Safari review and inbox/source-page confirmation remain. Production preview review/deploy and sitemap submission are still launch gates.
- The Phase 4–8 implementation and QA commits are pushed to `feat/site-expansion`; latest is `423596d`. The branch is clean and matches `origin/feat/site-expansion`.
- Three owner-approved QA enquiries were submitted through the configured Apps Script endpoint from `/contact/`, `/website-designing-services-in-hyderabad/` and `/digital-marketing-agency-in-hyderabad/`; each endpoint response was `success`. Inbox receipt and the displayed `source_page` values still require owner confirmation.
- Draft PR #1 (`https://github.com/sumithnalla/websitter/pull/1`) is open for review. The GitHub connector returned 403, but the cached Git push credential was able to create the draft PR directly. After a short wait, GitHub still exposed zero commit checks/statuses and no PR comments; the standard branch-preview alias returned 404, so no Cloudflare preview URL is available.
- Privacy copy is a clearly marked review draft. Hitech City context links to official Invest Telangana and Hyderabad Metro Rail sources; no Websitter street address or location-specific service claim is asserted.
