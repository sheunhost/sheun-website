import fs from 'fs';
import path from 'path';

const distPath = path.resolve(process.cwd(), 'dist');
const sitemapXml = fs.readFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), 'utf8');
const sitemapLocs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

const routes = sitemapLocs.map((loc) => loc.replace('https://www.sheun.online', '') || '/');

let failures = 0;
const titles = new Map();
const canonicals = new Map();

for (const route of routes) {
  const filePath = route === '/' ? path.join(distPath, 'index.html') : path.join(distPath, route.slice(1), 'index.html');
  if (!fs.existsSync(filePath)) {
    console.error(`[FAIL] Missing HTML file: ${route} -> ${filePath}`);
    failures++;
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf8');
  const rootMatch = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<\/body>/i);
  const rootHtml = rootMatch ? rootMatch[1] : '';
  const rootText = rootHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
  const desc = (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["']/i) || [])[1]?.trim() || '';
  const canonical = (html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1]?.trim() || '';
  const robots = (html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']+)["']/i) || [])[1]?.trim() || '';
  const h1Count = (rootHtml.match(/<h1[\s>]/gi) || []).length;
  const mainCount = (rootHtml.match(/<main[\s>]/gi) || []).length;
  const jsonLdBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

  const expectedCanonical = `https://www.sheun.online${route === '/' ? '' : route}`;
  const issues = [];

  if (!title) issues.push('missing <title>');
  if (!desc) issues.push('missing meta description');
  if (canonical !== expectedCanonical) issues.push(`canonical mismatch: "${canonical}" !== "${expectedCanonical}"`);
  if (/noindex/i.test(robots)) issues.push(`unexpected robots="${robots}"`);
  if (h1Count === 0) issues.push('missing <h1> in #root');
  if (mainCount > 1) issues.push(`nested <main> tags (${mainCount})`);
  if (rootHtml.includes('animate-spin')) issues.push('contains loading spinner markup in #root');
  if (rootText.length < 300) issues.push(`short #root text (${rootText.length} chars)`);
  if (jsonLdBlocks.length === 0) {
    issues.push('missing JSON-LD');
  } else {
    for (const block of jsonLdBlocks) {
      try {
        JSON.parse(block[1]);
      } catch (err) {
        issues.push(`invalid JSON-LD: ${err.message}`);
      }
    }
  }

  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(route);
  }
  if (canonical) {
    if (!canonicals.has(canonical)) canonicals.set(canonical, []);
    canonicals.get(canonical).push(route);
  }

  if (issues.length > 0) {
    console.error(`[FAIL] ${route}: ${issues.join('; ')}`);
    failures++;
  }
}

for (const [title, list] of titles.entries()) {
  if (list.length > 1) {
    console.error(`[FAIL] Duplicate <title> "${title}" across: ${list.join(', ')}`);
    failures++;
  }
}
for (const [canon, list] of canonicals.entries()) {
  if (list.length > 1) {
    console.error(`[FAIL] Duplicate canonical "${canon}" across: ${list.join(', ')}`);
    failures++;
  }
}

// Check 404.html
const notFoundPath = path.join(distPath, '404.html');
if (!fs.existsSync(notFoundPath)) {
  console.error('[FAIL] Missing dist/404.html');
  failures++;
} else {
  const notFoundHtml = fs.readFileSync(notFoundPath, 'utf8');
  if (!/content=["']noindex,\s*nofollow["']/i.test(notFoundHtml)) {
    console.error('[FAIL] dist/404.html missing noindex, nofollow');
    failures++;
  }
  if (/<link[^>]*rel=["']canonical["']/i.test(notFoundHtml)) {
    console.error('[FAIL] dist/404.html should not emit a canonical tag');
    failures++;
  }
}

console.log(`SEO Verification complete: checked ${routes.length} sitemap routes + 404.html. Failures: ${failures}`);
if (failures > 0) process.exit(1);
