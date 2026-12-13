Websitter website audit
This is a polished single-page creative-agency website for Websitter: bold “Swiss/brutalist” visual language, acid-green accents, large editorial typography, rounded cards, grid background, and interaction-heavy portfolio content.
Technology stack
- React 19 + TypeScript
- Vite 5 with SWC React compiler
- Tailwind CSS 3 + PostCSS
- shadcn/ui component source and Radix UI primitives
- React Router (/ and catch-all 404)
- React Query provider
- Lucide React icons
- Sonner toast notifications
- Google Apps Script endpoint for contact-form emails
- Google Fonts: Space Grotesk and JetBrains Mono
The actual active app is relatively lean, although package.json includes many libraries not used by the current pages: Supabase, Framer Motion, React Hook Form, Zod, Recharts, Embla, Zustand, Dropzone, etc.
Pages and information architecture
- / — one long-scrolling agency landing page
  1. Fixed navigation
  2. Hero: “BUILDING DIGITAL EXPERIENCES”
  3. Selected Works portfolio carousel
  4. Pricing grid
  5. Services/capabilities marquee
  6. About section
  7. Contact details and enquiry form
  8. Footer
- * — generic 404 page
The navigation offers Home, Work, About, and Contact. Pricing and Services exist but are not linked from the navigation.
Design system
Element	Implementation
Main background	#F3F3F3 off-white
Primary text	Near-black / black
Accent	Acid/lime green #ccff00
Dark section	Black with off-white type
Display font	Space Grotesk
Utility/body font	JetBrains Mono
Corners	Large rounded cards: 24–40px
Layout	Wide containers around 95% of viewport
Background texture	Fixed 80px black grid
Tone	Minimal, high-contrast, experimental creative studio


The design is consistent throughout: oversized all-caps headlines, tight tracking, monospace metadata, circle/pill CTAs, black/white cards, thin dividers, and lime-green hover states.
Motion and interactions
The website does not currently use Framer Motion, WebGL, Three.js, canvas animation, video, or true “motion graphics.” Motion is built with CSS and requestAnimationFrame.
Implemented movement includes:
- Hero heading reveals with 1-second fade-and-slide sequences.
- Scroll-reveal animations via IntersectionObserver.
- A bouncing down-arrow.
- Two auto-scrolling portfolio rows in opposite directions.
- Portfolio supports pointer drag, momentum, mouse-wheel horizontal scrolling, and mobile card snapping.
- Service marquee loops continuously over 30 seconds.
- Hover effects: image zoom, darker image overlays, slide-in project arrows, reveal metadata, grayscale-to-color profile photo, card shadow changes.
- Sticky navigation changes padding and uses mix-blend-difference after scrolling.
- Mobile logo rotates/flips when opening navigation.
Portfolio and imagery
There are 10 portfolio cards, duplicated three times each for seamless looping.
- Two local project visuals:
  - gg.png — E-commerce Evolution, linked to aoakh.pages.dev
  - LuxuryRealEstate.png — Luxury Real Estate
- Eight external Unsplash images used as placeholders or concept visuals.
- Only the first portfolio project has a destination link. The other nine currently look like projects but do not link anywhere.
- The About section uses profileimage.jpg.
Asset observations:
- profileimage.jpg is very large: 5209 × 5210 pixels / ~1.49 MB.
- LuxuryRealEstate.png is ~1.54 MB.
- ss.png, used for social previews, is ~1.15 MB.
- gg.png is ~936 KB.
- There are 16 unused local image assets, primarily fashion/portrait images plus profile.jpeg.
- No responsive image variants, srcset, explicit image dimensions, or lazy loading are used.
CSS and component architecture
Global visual styling is in [index.css](D:/sumith/WebSitter/src/index.css), while page areas are sensibly separated into components:
- [Navigation.tsx](D:\\sumith\\WebSitter\\src\\components\\Navigation.tsx)
- [HeroSection.tsx](D:\\sumith\\WebSitter\\src\\components\\HeroSection.tsx)
- [PortfolioSection.tsx](D:\\sumith\\WebSitter\\src\\components\\PortfolioSection.tsx)
- [PricingSection.tsx](D:\\sumith\\WebSitter\\src\\components\\PricingSection.tsx)
- [ServicesSection.tsx](D:\\sumith\\WebSitter\\src\\components\\ServicesSection.tsx)
- [AboutSection.tsx](D:\\sumith\\WebSitter\\src\\components\\AboutSection.tsx)
- [ContactSection.tsx](D:\\sumith\\WebSitter\\src\\components\\ContactSection.tsx)
The project includes a broad shadcn/ui library folder, but the live site mainly uses Button, Dialog, Tooltip, and Sonner.
Forms and conversion flow
There are two forms:
- Contact modal from the hero CTA.
- Full contact form in the contact section.
The form captures name, email, project message, and Indian mobile number. It displays success feedback using Sonner and sends data to an Apps Script web app configured through VITE_APPS_SCRIPT_URL.
Primary conversion paths:
- WhatsApp “Let’s Talk” button
- Pricing-card WhatsApp CTAs
- Hero contact modal
- Contact form
- Mailto and phone links
SEO and metadata
Good foundations are present:
- Page title, description, canonical URL, keywords, robots configuration.
- Open Graph and Twitter metadata.
- Social-preview image.
- ProfessionalService JSON-LD schema with contact details and social profiles.
- robots.txt permits crawling.
Gaps:
- No sitemap.
- No web app manifest.
- No image alt-text strategy beyond basic labels.
- The site is a client-side SPA, so the HTML body has no meaningful server-rendered marketing content.
- The favicon SVG exists but the site uses a PNG logo instead.
Important issues to fix
1. Character encoding is broken in visible copy.
   Examples include â€”, â‚¹, â€¢, and Â©. The site will display garbled em dashes, rupee symbols, bullets, and copyright text. This is the highest-priority visual/content defect.
2. Runtime logo processing is unnecessary and unreliable in production.
   The page converts JPEG logos to transparent PNGs in the browser, then attempts to POST them to /api/save-image. That endpoint only exists in the Vite development server, so production visitors make failed requests and fall back to data URLs/static assets. The already-created PNG files should simply be used directly.
3. Development image-write endpoint is unsafe.
   The Vite middleware accepts a client-provided filename and writes under public/images. It should be removed once static logos are committed; otherwise filename/path validation is required.
4. Contact form reports success optimistically.
   It uses mode: 'no-cors', so JavaScript cannot read the Apps Script response. A network request may appear successful even if Apps Script fails to process it.
5. Apps Script email HTML is not escaped.
   Submitted values are interpolated into HTML email directly. Client-side validation can be bypassed, so HTML escaping should happen in Apps Script before email generation.
6. .env.example is malformed.
   Its comment and VITE_APPS_SCRIPT_URL are joined onto one line, so it is not a reliable configuration template.
7. Accessibility needs attention.
   - The bouncing arrow is a clickable SVG rather than a keyboard-accessible button.
   - Hover-only project information is weak for touch and keyboard users.
   - The portfolio wheel handler prevents normal vertical scrolling while hovered.
   - Continuous marquee/carousel animation does not respect prefers-reduced-motion.
   - Several small gray monospace labels are borderline for contrast.
   - Pricing cards show a pointer cursor but are not themselves clickable.
8. Performance can improve.
   - Large local PNG/JPEG assets should be resized and converted to WebP/AVIF.
   - Portfolio images need lazy loading and responsive sizes.
   - The continuous dual requestAnimationFrame carousels are more CPU-intensive than CSS animation or a pause-when-offscreen approach.
   - Google Fonts and Unsplash images create third-party network dependencies.
9. Content/credibility gaps.
   - The About section claims WebGL/Three.js, motion design, Node/PostgreSQL/Supabase/AWS, but the shipped site does not demonstrate those technologies.
   - Twitter and LinkedIn links are placeholders (#).
   - Nine showcased projects are non-clickable concept cards.
   - The package name remains shadcnui, rather than a project-specific identifier.
Quality check
- npm run lint passes.
- Production build passes successfully.
- Output: ~437 KB JavaScript uncompressed / ~137.7 KB gzip; ~73.5 KB CSS / ~12.4 KB gzip.
- No automated test suite is configured.
Overall: the site has a strong agency-grade visual direction and a genuinely custom portfolio interaction, but it needs a cleanup pass focused on encoding, asset optimization, form reliability/security, accessibility, and removing development-only image-processing behavior before it should be considered production-finished.