import fs from 'fs';
import path from 'path';

const distPath = path.resolve(process.cwd(), 'dist');

const testRoutes = [
  // Canonical Semantic Slug Blog Routes
  { route: '/blog/shopify-settings-guide', expectedType: 'article', isBlog: true, name: 'Shopify Settings Guide' },
  { route: '/blog/shopify-speed-optimization', expectedType: 'article', isBlog: true, name: 'Shopify Speed Optimization' },
  { route: '/blog/best-dropshipping-apps', expectedType: 'article', isBlog: true, name: 'Best Dropshipping Apps' },
  { route: '/blog/fashion-dropshipping-guide', expectedType: 'article', isBlog: true, name: 'Fashion Dropshipping Guide' },
  { route: '/blog/woocommerce-to-shopify-migration', expectedType: 'article', isBlog: true, name: 'WooCommerce Migration Guide' },
  { route: '/blog/shopify-seo-guide', expectedType: 'article', isBlog: true, name: 'Shopify SEO Guide' },
  { route: '/blog/leveraging-shopify-markets', expectedType: 'article', isBlog: true, name: 'Leveraging Shopify Markets' },
  { route: '/blog/shopify-not-converting', expectedType: 'article', isBlog: true, name: 'Shopify Not Converting Guide' },

  // Core Standalone & Landing Routes
  { route: '/', expectedType: 'website', isBlog: false, name: 'Homepage' },
  { route: '/about', expectedType: 'website', isBlog: false, name: 'About Page' },
  { route: '/services', expectedType: 'website', isBlog: false, name: 'Services Directory' },
  { route: '/portfolio', expectedType: 'website', isBlog: false, name: 'Portfolio' },
  { route: '/calculator', expectedType: 'website', isBlog: false, name: 'ROI Calculator' },
  { route: '/blog', expectedType: 'website', isBlog: false, name: 'Blog Index' },
  { route: '/contact', expectedType: 'website', isBlog: false, name: 'Contact' },
  { route: '/christmas-2027', expectedType: 'website', isBlog: false, name: 'Christmas 2027 Offer' },
  { route: '/services/speed', expectedType: 'website', isBlog: false, name: 'Shopify Speed Service' },
  { route: '/services/seo', expectedType: 'website', isBlog: false, name: 'Shopify SEO Service' },
  { route: '/services/cro', expectedType: 'website', isBlog: false, name: 'Shopify CRO Service' },
  { route: '/shopify-migration', expectedType: 'website', isBlog: false, name: 'Shopify Migration Hub' },
  { route: '/shopify-migration/woocommerce-to-shopify', expectedType: 'website', isBlog: false, name: 'WooCommerce to Shopify Migration' },
  { route: '/shopify-migration/wix-to-shopify', expectedType: 'website', isBlog: false, name: 'Wix to Shopify Migration' },
  { route: '/shopify-migration/wordpress-to-shopify', expectedType: 'website', isBlog: false, name: 'WordPress to Shopify Migration' },
  { route: '/shopify-migration/squarespace-to-shopify', expectedType: 'website', isBlog: false, name: 'Squarespace to Shopify Migration' },
  { route: '/shopify-migration/etsy-to-shopify', expectedType: 'website', isBlog: false, name: 'Etsy to Shopify Migration' },
  { route: '/shopify-development', expectedType: 'website', isBlog: false, name: 'Shopify Development Category' },
  { route: '/shopify-maintenance', expectedType: 'website', isBlog: false, name: 'Shopify Maintenance Category' },
  { route: '/shopify-optimization', expectedType: 'website', isBlog: false, name: 'Shopify Optimization Category' },
  { route: '/marketing-retention', expectedType: 'website', isBlog: false, name: 'Marketing & Retention Category' },
  { route: '/services/app-conflicts', expectedType: 'website', isBlog: false, name: 'Shopify App Conflict Resolution' },
  { route: '/blog/prepare-ecommerce-store-for-2027', expectedType: 'article', isBlog: false, name: 'Prepare Your E-commerce Store for 2027' },
  { route: '/automation', expectedType: 'website', isBlog: false, name: 'Automation Home' },
  { route: '/automation/services', expectedType: 'website', isBlog: false, name: 'Automation Services' },
  { route: '/automation/industries', expectedType: 'website', isBlog: false, name: 'Automation Industries' },
  { route: '/automation/contact', expectedType: 'website', isBlog: false, name: 'Automation Contact' },
];

function extractTag(html, regex) {
  const match = html.match(regex);
  return match ? match[1] : null;
}

function validateHtml(route, html, isBlog) {
  const errors = [];
  const findings = {};

  findings.title = extractTag(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  if (!findings.title) errors.push('Missing <title> tag');

  findings.canonical = extractTag(html, /<link[^>]*rel=["']canonical["'][^>]*href=["'](.*?)["']/i);
  if (!findings.canonical) errors.push('Missing <link rel="canonical"> tag');
  else if (!findings.canonical.startsWith('https://www.sheun.online')) {
    errors.push(`Canonical is not absolute HTTPS URL: ${findings.canonical}`);
  }

  findings.description = extractTag(html, /<meta[^>]*name=["']description["'][^>]*content=["'](.*?)["']/i);
  if (!findings.description) errors.push('Missing <meta name="description"> tag');

  findings.ogTitle = extractTag(html, /<meta[^>]*property=["']og:title["'][^>]*content=["'](.*?)["']/i);
  findings.ogDesc = extractTag(html, /<meta[^>]*property=["']og:description["'][^>]*content=["'](.*?)["']/i);
  findings.ogUrl = extractTag(html, /<meta[^>]*property=["']og:url["'][^>]*content=["'](.*?)["']/i);
  findings.ogType = extractTag(html, /<meta[^>]*property=["']og:type["'][^>]*content=["'](.*?)["']/i);
  findings.ogSiteName = extractTag(html, /<meta[^>]*property=["']og:site_name["'][^>]*content=["'](.*?)["']/i);
  findings.ogImage = extractTag(html, /<meta[^>]*property=["']og:image["'][^>]*content=["'](.*?)["']/i);

  if (!findings.ogTitle) errors.push('Missing og:title');
  if (!findings.ogDesc) errors.push('Missing og:description');
  if (!findings.ogUrl) errors.push('Missing og:url');
  if (!findings.ogType) errors.push('Missing og:type');
  if (findings.ogSiteName !== 'Sheun Hub') errors.push(`og:site_name must be "Sheun Hub", found: "${findings.ogSiteName}"`);
  if (!findings.ogImage || !findings.ogImage.startsWith('https://')) {
    errors.push(`og:image must be an absolute HTTPS URL, found: "${findings.ogImage}"`);
  }

  findings.twitterCard = extractTag(html, /<meta[^>]*name=["']twitter:card["'][^>]*content=["'](.*?)["']/i);
  findings.twitterTitle = extractTag(html, /<meta[^>]*name=["']twitter:title["'][^>]*content=["'](.*?)["']/i);
  findings.twitterDesc = extractTag(html, /<meta[^>]*name=["']twitter:description["'][^>]*content=["'](.*?)["']/i);
  findings.twitterImage = extractTag(html, /<meta[^>]*name=["']twitter:image["'][^>]*content=["'](.*?)["']/i);

  if (findings.twitterCard !== 'summary_large_image') errors.push(`twitter:card must be "summary_large_image", found: "${findings.twitterCard}"`);
  if (!findings.twitterTitle) errors.push('Missing twitter:title');
  if (!findings.twitterDesc) errors.push('Missing twitter:description');
  if (!findings.twitterImage || !findings.twitterImage.startsWith('https://')) {
    errors.push(`twitter:image must be an absolute HTTPS URL, found: "${findings.twitterImage}"`);
  }

  const jsonLdMatch = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  if (!jsonLdMatch) {
    errors.push('Missing <script type="application/ld+json"> structured data block');
  } else {
    try {
      const parsedJson = JSON.parse(jsonLdMatch[1]);
      if (isBlog && parsedJson['@type'] !== 'BlogPosting') {
        errors.push(`Blog route Schema.org @type must be "BlogPosting", found "${parsedJson['@type']}"`);
      }
    } catch (e) {
      errors.push(`Malformed JSON-LD script: ${e.message}`);
    }
  }

  return { errors, findings };
}

async function runValidation() {
  let passed = 0;
  let failed = 0;

  for (const item of testRoutes) {
    const filePath = item.route === '/'
      ? path.join(distPath, 'index.html')
      : path.join(distPath, item.route.replace(/^\//, ''), 'index.html');

    if (!fs.existsSync(filePath)) {
      console.log(`[FAIL] ${item.route} - File not found: ${filePath}`);
      failed++;
      continue;
    }

    const htmlContent = fs.readFileSync(filePath, 'utf8');
    const { errors } = validateHtml(item.route, htmlContent, item.isBlog);

    if (errors.length > 0) {
      console.log(`[FAIL] ${item.route} (${item.name})`);
      errors.forEach((err) => console.log(`   - ERROR: ${err}`));
      failed++;
    } else {
      passed++;
    }
  }

  console.log(`SOCIAL METADATA AUDIT COMPLETE: ${passed} Passed, ${failed} Failed out of ${testRoutes.length} Tested Routes.`);
  if (failed > 0) process.exit(1);
}

runValidation();
