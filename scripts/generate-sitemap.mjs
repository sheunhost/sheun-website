import fs from 'fs';
import path from 'path';

// Canonical, indexable URLs only.
// Excludes redirected routes (/blog/1..8, root blog aliases, /seo-sprint, /audit, /visualizer, /services/migration)
// and non-indexable utility routes (/automation/thank-you, /404).
// Uses accurate lastmod dates rather than stamping every route with the current build date.
const routes = [
  // Core & Campaign Pages
  { url: '/', lastmod: '2026-12-07', priority: '1.0', changefreq: 'weekly' },
  { url: '/about', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },
  { url: '/portfolio', lastmod: '2026-10-15', priority: '0.8', changefreq: 'monthly' },
  { url: '/calculator', lastmod: '2026-09-21', priority: '0.7', changefreq: 'monthly' },
  { url: '/apply', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog', lastmod: '2026-12-05', priority: '0.9', changefreq: 'weekly' },
  { url: '/contact', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/privacy-policy', lastmod: '2026-04-01', priority: '0.4', changefreq: 'yearly' },
  { url: '/terms-of-service', lastmod: '2026-12-19', priority: '0.4', changefreq: 'yearly' },
  { url: '/shopify-seo-sprint', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/shopify-store-audit', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/christmas-2027', lastmod: '2026-12-07', priority: '0.9', changefreq: 'weekly' },
  { url: '/blog/prepare-ecommerce-store-for-2027', lastmod: '2026-12-05', priority: '0.8', changefreq: 'monthly' },

  // Category Overview Pages
  { url: '/shopify-migration', lastmod: '2026-09-21', priority: '1.0', changefreq: 'weekly' },
  { url: '/shopify-development', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },
  { url: '/shopify-maintenance', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },
  { url: '/shopify-optimization', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },
  { url: '/marketing-retention', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },

  // Platform-Specific Migration Pages
  { url: '/shopify-migration/woocommerce-to-shopify', lastmod: '2026-09-21', priority: '0.9', changefreq: 'monthly' },
  { url: '/shopify-migration/wix-to-shopify', lastmod: '2026-09-21', priority: '0.9', changefreq: 'monthly' },
  { url: '/shopify-migration/wordpress-to-shopify', lastmod: '2026-09-21', priority: '0.9', changefreq: 'monthly' },
  { url: '/shopify-migration/squarespace-to-shopify', lastmod: '2026-09-21', priority: '0.9', changefreq: 'monthly' },
  { url: '/shopify-migration/etsy-to-shopify', lastmod: '2026-09-21', priority: '0.9', changefreq: 'monthly' },

  // Individual Service Pages
  { url: '/services/setup', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/dropshipping', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/custom', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/plus', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/apps', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/bug', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/theme-troubleshooting', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/app-conflicts', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/technical-support', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/seo', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/speed', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/cro', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/email-marketing', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/paid-ads', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/influencer-affiliate', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },

  // Canonical Blog Articles (/blog/<slug> only)
  { url: '/blog/shopify-settings-guide', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/shopify-speed-optimization', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/best-dropshipping-apps', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/fashion-dropshipping-guide', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/woocommerce-to-shopify-migration', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/shopify-seo-guide', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/leveraging-shopify-markets', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/blog/shopify-not-converting', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },

  // Automation Division Routes
  { url: '/automation', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },
  { url: '/automation/services', lastmod: '2026-09-21', priority: '0.9', changefreq: 'weekly' },
  { url: '/automation/solutions', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/industries', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/case-studies', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/about', lastmod: '2026-09-21', priority: '0.7', changefreq: 'monthly' },
  { url: '/automation/faq', lastmod: '2026-09-21', priority: '0.7', changefreq: 'monthly' },
  { url: '/automation/contact', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/privacy-policy', lastmod: '2026-04-01', priority: '0.4', changefreq: 'yearly' },
  { url: '/automation/terms', lastmod: '2026-04-01', priority: '0.4', changefreq: 'yearly' },
  { url: '/automation/services/ai-workflow-automation', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/gohighlevel-crm', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/ai-chatbots', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/ai-voice-agents', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/business-process-automation', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/crm-integration', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/email-marketing-automation', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
  { url: '/automation/services/custom-api-n8n-zapier', lastmod: '2026-09-21', priority: '0.8', changefreq: 'monthly' },
];

const seen = new Set();
for (const r of routes) {
  if (seen.has(r.url)) {
    throw new Error(`Duplicate URL in sitemap: ${r.url}`);
  }
  seen.add(r.url);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>https://www.sheun.online${r.url}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

fs.mkdirSync('public', { recursive: true });
fs.writeFileSync(path.join('public', 'sitemap.xml'), sitemap, 'utf8');
if (fs.existsSync('dist')) {
  fs.writeFileSync(path.join('dist', 'sitemap.xml'), sitemap, 'utf8');
}
console.log(`Sitemap generated with ${routes.length} unique canonical URLs!`);
