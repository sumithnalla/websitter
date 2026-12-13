import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { allPages } from '../src/content/pageData';
import { mockupKeys, type MockupKey } from '../src/components/mockups/Mockup';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'public/images/generated');
const registry = path.join(root, 'src/content/shared/images.ts');
const ogSources = path.join(root, 'src/content/shared/og-svg');
const port = 4174;
const keysByTemplate: Record<string, MockupKey> = {
  ServicePage: 'google-dashboard', HubPage: 'analytics', PackagePage: 'lead-table',
  IndustryPage: 'website-real-estate', LocationPage: 'local-pack', LegalPage: 'website-business', BlogPostPage: 'google-search',
  CorePage: 'website-business', AuditLandingPage: 'analytics', PortfolioPage: 'website-real-estate',
};
const keysByPath: Record<string, MockupKey> = {
  '/influencer-marketing-agency-in-hyderabad/': 'instagram-grid',
  '/youtube-ads-agency-in-hyderabad/': 'video-storyboard',
  '/linkedin-ads-agency-in-hyderabad/': 'lead-table',
  '/online-reputation-management-in-hyderabad/': 'lead-table',
  '/mobile-app-development-company-in-hyderabad/': 'website-business',
  '/web-hosting-services-in-hyderabad/': 'website-business',
  '/company-registration-services-in-hyderabad/': 'gst-dashboard',
  '/business-automation-services-in-hyderabad/': 'crm-pipeline',
  '/digital-marketing-for-restaurants-in-hyderabad/': 'instagram-grid',
  '/digital-marketing-for-startups-in-hyderabad/': 'analytics',
  '/digital-marketing-for-interior-designers-in-hyderabad/': 'website-real-estate',
  '/product-photography-services-in-hyderabad/': 'website-commerce',
  '/careers/': 'lead-table',
  '/digital-marketing-agency-in-kondapur/': 'local-pack',
  '/digital-marketing-agency-in-banjara-hills/': 'local-pack',
  '/digital-marketing-agency-in-jubilee-hills/': 'local-pack',
  '/digital-marketing-agency-in-ameerpet/': 'local-pack',
  '/digital-marketing-agency-in-telangana/': 'analytics',
  '/industries/': 'analytics',
  '/digital-marketing-for-exim-businesses-in-india/': 'website-business',
  '/digital-marketing-for-event-and-av-rental-companies-in-hyderabad/': 'video-storyboard',
  '/digital-marketing-for-event-planners-in-hyderabad/': 'instagram-grid',
  '/digital-marketing-for-healthcare-in-hyderabad/': 'analytics',
  '/digital-marketing-for-education-in-hyderabad/': 'lead-table',
  '/areas-we-serve/': 'local-pack',
  '/digital-marketing-agency-in-gachibowli/': 'local-pack',
  '/digital-marketing-agency-in-madhapur/': 'local-pack',
  '/digital-marketing-agency-in-kukatpally/': 'local-pack',
  '/digital-marketing-agency-in-secunderabad/': 'local-pack',
  '/website-development-company-in-hyderabad/': 'website-business',
  '/website-designing-company-in-hyderabad/': 'website-business',
  '/web-development-company-in-hyderabad/': 'website-business',
  '/e-commerce-website-development-company-in-hyderabad/': 'website-commerce',
  '/custom-web-development-company-in-hyderabad/': 'website-business',
  '/landing-page-design-company-in-hyderabad/': 'website-landing',
  '/video-production-company-in-hyderabad/': 'video-storyboard',
  '/ai-video-production-company-in-hyderabad/': 'video-storyboard',
  '/logo-design-and-branding-company-in-hyderabad/': 'instagram-grid',
  '/custom-crm-development-company-in-hyderabad/': 'crm-pipeline',
  '/digital-growth-partnership/': 'analytics',
  '/packages/meta-ads-packages/': 'lead-table',
  '/packages/website-development-packages/': 'website-business',
  '/packages/website-and-ads-packages/': 'analytics',
  '/digital-marketing-for-it-training-institutes-in-hyderabad/': 'lead-table',
  '/ppc-management-company-in-hyderabad/': 'google-dashboard',
  '/performance-marketing-agency-in-hyderabad/': 'analytics',
  '/google-business-profile-optimization-in-hyderabad/': 'local-pack',
  '/technical-seo-services-in-hyderabad/': 'google-search',
  '/ecommerce-seo-services-in-hyderabad/': 'website-commerce',
  '/content-marketing-agency-in-hyderabad/': 'social-calendar',
  '/email-marketing-services-in-hyderabad/': 'email-campaign',
  '/whatsapp-marketing-services-in-hyderabad/': 'whatsapp-chat',
  '/conversion-rate-optimization-services-in-hyderabad/': 'analytics',
  '/wordpress-development-company-in-hyderabad/': 'website-business',
  '/shopify-development-company-in-hyderabad/': 'website-commerce',
  '/web-application-development-company-in-hyderabad/': 'crm-pipeline',
  '/ui-ux-design-company-in-hyderabad/': 'website-business',
  '/website-redesign-services-in-hyderabad/': 'website-business',
  '/website-maintenance-services-in-hyderabad/': 'website-business',
  '/real-estate-website-development-in-hyderabad/': 'website-real-estate',
  '/corporate-video-production-in-hyderabad/': 'video-storyboard',
  '/reels-and-short-video-production-in-hyderabad/': 'video-storyboard',
  '/motion-graphics-and-animation-company-in-hyderabad/': 'video-storyboard',
  '/graphic-design-services-in-hyderabad/': 'instagram-grid',
  '/ad-creative-design-services-in-hyderabad/': 'meta-carousel',
  '/ai-content-creation-services/': 'ai-answer',
  '/domain-registration-services-in-india/': 'website-business',
  '/ai-chatbot-development-company-in-hyderabad/': 'whatsapp-chat',
  '/tax-filing-services-in-hyderabad/': 'gst-dashboard',
  '/gst-registration-and-filing-services-in-hyderabad/': 'gst-dashboard',
  '/income-tax-return-filing-services-in-hyderabad/': 'gst-dashboard',
  '/packages/social-media-management-packages/': 'social-calendar',
  '/packages/custom-growth-partnership/': 'analytics',
};
const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]!);
const linesFor = (value: string) => {
  const words = value.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length > 31 && line) { lines.push(line); line = word; }
    else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
};
const ogSvg = (title: string, description: string) => {
  const rows = linesFor(title);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#080808"/><circle cx="1080" cy="76" r="220" fill="#CCFF00"/><circle cx="1080" cy="76" r="160" fill="#080808"/><rect x="82" y="72" width="68" height="68" rx="34" fill="#CCFF00"/><text x="116" y="117" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="32" fill="#080808">W.</text><text x="180" y="116" font-family="Arial,sans-serif" font-size="25" letter-spacing="4" fill="#fff">WEBSITTER / FIELD NOTES</text><text x="82" y="250" font-family="Arial,sans-serif" font-weight="700" font-size="72" letter-spacing="-3" fill="#fff">${rows.map((line, i) => `<tspan x="82" dy="${i ? 82 : 0}">${esc(line)}</tspan>`).join('')}</text><text x="84" y="526" font-family="Arial,sans-serif" font-size="24" fill="#b7b7b7">${esc(description.slice(0, 100))}</text><rect x="82" y="565" width="180" height="8" rx="4" fill="#CCFF00"/></svg>`;
};
const toWebp = async (page: import('@playwright/test').Page, png: Buffer, width: number) => page.evaluate(async ({ data, width }) => {
  const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode();
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = Math.round(width * image.height / image.width);
  const context = canvas.getContext('2d')!; context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error('WebP encoding failed')), 'image/webp', .83));
  const bytes = new Uint8Array(await blob.arrayBuffer()); let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
  return { base64: btoa(binary), height: canvas.height };
}, { data: png.toString('base64'), width });

await mkdir(output, { recursive: true });
await mkdir(ogSources, { recursive: true });
const server = spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: 'ignore', windowsHide: true });
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 50 && !ready; attempt++) {
    if (server.exitCode !== null) throw new Error('Vite gallery server exited before starting');
    try { const response = await fetch(`http://127.0.0.1:${port}/scripts/mockup-gallery.html`); ready = response.ok; } catch { await delay(300); }
  }
  if (!ready) throw new Error('Timed out waiting for the mockup gallery server');
  // Use the installed Edge/Chromium channel; set PLAYWRIGHT_CHROMIUM_EXECUTABLE for CI hosts without Edge.
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : { channel: 'msedge' }) });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const records: Record<string, { src: string; srcSet: string; alt: string; width: number; height: number; og: string }> = {};
  for (const data of allPages) {
    const key = keysByPath[data.path] ?? keysByTemplate[data.template];
    if (!mockupKeys.includes(key)) throw new Error(`Missing mockup key for ${data.path}`);
    const slug = data.path.split('/').filter(Boolean).join('-') || 'home';
    await page.goto(`http://127.0.0.1:${port}/scripts/mockup-gallery.html?mockup=${key}`);
    await page.locator('[data-mockup]').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const variants: string[] = [];
    for (const width of [640, 1024, 1600]) {
      await page.setViewportSize({ width, height: Math.ceil(width * .625) });
      const png = await page.locator('[data-mockup]').screenshot({ type: 'png' });
      const encoded = await toWebp(page, png, width);
      const file = `${slug}-${key}-mockup-${width}.webp`;
      await writeFile(path.join(output, file), Buffer.from(encoded.base64, 'base64'));
      variants.push(`/images/generated/${file} ${width}w`);
    }
    const ogName = `${slug}-og.webp`;
    const svg = ogSvg(data.hero.h1, data.seo.description);
    await writeFile(path.join(ogSources, `${slug}.svg`), svg, 'utf8');
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.setContent(svg, { waitUntil: 'load' });
    const ogPng = await page.locator('svg').screenshot({ type: 'png' });
    const ogWebp = await toWebp(page, ogPng, 1200);
    await writeFile(path.join(output, ogName), Buffer.from(ogWebp.base64, 'base64'));
    records[data.path] = {
      src: variants[1].split(' ')[0], srcSet: variants.join(', '),
      alt: `Illustrative ${key.replaceAll('-', ' ')} interface for ${data.hero.h1}; all names and values are fictional.`,
      width: 1024, height: 640, og: `/images/generated/${ogName}`,
    };
  }
  await mkdir(path.dirname(registry), { recursive: true });
  await writeFile(registry, `// Generated by npm run images. Edit the mockup sources, then regenerate.\nexport const pageImages = ${JSON.stringify(records, null, 2)} as const;\n`);
  console.log(`Generated responsive WebP mockups and 1200×630 OG WebP cards for ${allPages.length} pages.`);
} finally {
  await browser?.close();
  server.kill();
}
