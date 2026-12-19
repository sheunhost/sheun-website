import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const distPath = path.resolve(process.cwd(), 'dist');

const serverRenderPath = path.resolve(distPath, 'server-render.cjs');
if (!fs.existsSync(serverRenderPath)) {
  console.error('dist/server-render.cjs not found. Build server-render bundle first.');
  process.exit(1);
}
const { renderPage } = require(serverRenderPath);

// Canonical, indexable routes (must match scripts/generate-sitemap.mjs)
const indexableRoutes = [
  '/',
  '/about',
  '/services',
  '/portfolio',
  '/calculator',
  '/apply',
  '/blog',
  '/blog/prepare-ecommerce-store-for-2027',
  '/christmas-2027',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
  '/shopify-seo-sprint',
  '/shopify-store-audit',
  '/shopify-migration',
  '/shopify-development',
  '/shopify-maintenance',
  '/shopify-optimization',
  '/marketing-retention',
  '/shopify-migration/woocommerce-to-shopify',
  '/shopify-migration/wix-to-shopify',
  '/shopify-migration/wordpress-to-shopify',
  '/shopify-migration/squarespace-to-shopify',
  '/shopify-migration/etsy-to-shopify',
  '/services/setup',
  '/services/dropshipping',
  '/services/custom',
  '/services/plus',
  '/services/apps',
  '/services/bug',
  '/services/theme-troubleshooting',
  '/services/app-conflicts',
  '/services/technical-support',
  '/services/seo',
  '/services/speed',
  '/services/cro',
  '/services/email-marketing',
  '/services/paid-ads',
  '/services/influencer-affiliate',
  '/blog/shopify-settings-guide',
  '/blog/shopify-speed-optimization',
  '/blog/best-dropshipping-apps',
  '/blog/fashion-dropshipping-guide',
  '/blog/woocommerce-to-shopify-migration',
  '/blog/shopify-seo-guide',
  '/blog/leveraging-shopify-markets',
  '/blog/shopify-not-converting',
  '/automation',
  '/automation/services',
  '/automation/solutions',
  '/automation/industries',
  '/automation/case-studies',
  '/automation/about',
  '/automation/faq',
  '/automation/contact',
  '/automation/privacy-policy',
  '/automation/terms',
  '/automation/services/ai-workflow-automation',
  '/automation/services/gohighlevel-crm',
  '/automation/services/ai-chatbots',
  '/automation/services/ai-voice-agents',
  '/automation/services/business-process-automation',
  '/automation/services/crm-integration',
  '/automation/services/email-marketing-automation',
  '/automation/services/custom-api-n8n-zapier',
];

// Non-indexable static pages still prerendered for fast user loading / genuine 404 responses
const utilityRoutes = [
  { route: '/automation/thank-you', output: 'automation/thank-you/index.html', expectNoindex: true },
  { route: '/404', output: '404.html', expectNoindex: true },
];

function stripPlaceholderHeadTags(templateHtml) {
  return templateHtml
    .replace(/<title[^>]*>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name=["'](?:title|description|keywords|author|robots)["'][^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property=["'](?:og|article):[^"']+["'][^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel=["']canonical["'][^>]*\/?>\s*/gi, '');
}

function buildHtmlFromSsr(baseTemplate, route, { expectNoindex = false } = {}) {
  const { html: appHtml, helmet } = renderPage(route);

  if (!appHtml || appHtml.trim().length === 0) {
    throw new Error(`Empty SSR output for route: ${route}`);
  }
  if (!helmet) {
    throw new Error(`Missing Helmet context for route: ${route}`);
  }

  const helmetHead = [
    helmet.title?.toString() || '',
    helmet.meta?.toString() || '',
    helmet.link?.toString() || '',
    helmet.script?.toString() || '',
  ]
    .filter(Boolean)
    .join('\n    ');

  let out = stripPlaceholderHeadTags(baseTemplate);
  out = out.replace('</head>', () => `    ${helmetHead}\n  </head>`);

  // Free up bandwidth on inner routes by dropping home-specific hero preload
  if (route !== '/') {
    out = out.replace(/<link\s+rel=["']preload["']\s+href=["']\/hero-mockup\.webp["'][^>]*\/?>\s*/gi, '');
  }

  // Replace #root contents and remove stale homepage <noscript> fallback
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>(\s*<!--[\s\S]*?-->)?(\s*<noscript>[\s\S]*?<\/noscript>)?/i,
    () => `<div id="root">${appHtml}</div>`
  );

  // Sanity checks to guarantee real prerendered HTML and valid metadata
  const textOnly = appHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const h1Match = appHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!h1Match) {
    throw new Error(`Missing <h1> in prerendered HTML for route: ${route}`);
  }
  if (textOnly.length < 200) {
    throw new Error(`Prerendered content too short (${textOnly.length} chars) for route: ${route}`);
  }
  if (expectNoindex) {
    if (!/content=["']noindex,\s*nofollow["']/i.test(helmetHead)) {
      throw new Error(`Expected noindex, nofollow on utility route: ${route}`);
    }
  } else {
    const expectedCanonical = `https://www.sheun.online${route === '/' ? '' : route}`;
    if (!helmetHead.includes(`href="${expectedCanonical}"`)) {
      throw new Error(`Canonical mismatch on ${route}. Expected: ${expectedCanonical}`);
    }
    if (/content=["']noindex/i.test(helmetHead)) {
      throw new Error(`Unexpected noindex on indexable route: ${route}`);
    }
  }

  return out;
}

async function runPrerender() {
  console.log('Starting React 19 build-time SSR prerendering (single source of truth via Helmet)...');
  const templatePath = path.join(distPath, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf8');
  let count = 0;

  for (const route of indexableRoutes) {
    const html = buildHtmlFromSsr(baseTemplate, route);
    const outPath = route === '/'
      ? path.join(distPath, 'index.html')
      : path.join(distPath, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    count++;
  }

  for (const util of utilityRoutes) {
    const html = buildHtmlFromSsr(baseTemplate, util.route, { expectNoindex: util.expectNoindex });
    const outPath = path.join(distPath, util.output);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    count++;
  }

  console.log(`Successfully prerendered ${count} complete static HTML files (${indexableRoutes.length} indexable + ${utilityRoutes.length} utility)!`);
}

runPrerender().catch((err) => {
  console.error('Prerender error:', err);
  process.exit(1);
});
