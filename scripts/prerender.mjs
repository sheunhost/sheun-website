import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const distPath = path.resolve(process.cwd(), 'dist');

let renderPage = null;
try {
  const serverRenderPath = path.resolve(distPath, 'server-render.cjs');
  if (fs.existsSync(serverRenderPath)) {
    const serverMod = require(serverRenderPath);
    renderPage = serverMod.renderPage;
  }
} catch (err) {
  console.warn('Could not load dist/server-render.cjs:', err.message);
}

const blogPosts = {
  "1": {
    id: "1",
    slug: "shopify-settings-guide",
    title: "10 Shopify Settings Most Store Owners Miss | Sheun Hub",
    heading: "10 Shopify Settings Most Store Owners Miss (And Why They Cost You Sales)",
    description: "Audit hidden Shopify admin settings to boost conversion rates, optimize checkout pipelines, and streamline global delivery for international brands.",
    keywords: "Shopify Settings Guide, Shopify Backend Settings, Shopify checkout audit, Shopify international markets setup, Shopify configuration tips",
    category: "Shopify Tips",
    datePublished: "2026-04-12T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-1.jpg",
    excerpt: "Hidden configuration errors in your Shopify admin can stifle your growth. In this technical audit, we reveal the high-impact settings from tax calculation triggers to checkout script optimization.",
    contentHtml: `
      <article>
        <h1>10 Shopify Settings Most Store Owners Miss (And Why They Cost You Sales)</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on April 12, 2026 | Category: Shopify Tips</p>
        <p>Building a successful Shopify store isn't just about selecting a modern theme and driving ad traffic. Behind the scenes, subtle configuration oversights in your Shopify admin settings silently leak conversions, increase checkout drop-offs, and hinder international revenue.</p>
        <h2>Key Shopify Settings Covered</h2>
        <ol>
          <li><strong>Multi-Currency Price Rounding:</strong> Clean aesthetic prices in Shopify Markets without ugly decimals.</li>
          <li><strong>Dynamic Checkout Buttons:</strong> Routing buyers efficiently based on average order value.</li>
          <li><strong>International Duties and Taxes:</strong> Displaying Delivered Duty Paid (DDP) to prevent customs rejections.</li>
          <li><strong>Payment Authorization Capture:</strong> Manual vs automated capture timing for fulfillment safety.</li>
          <li><strong>Backup Shipping Rates:</strong> Fallback shipping profiles to avoid cart abandonment.</li>
          <li><strong>New Customer Accounts:</strong> Passwordless login via email code to reduce friction.</li>
          <li><strong>Web Pixels API:</strong> Async event tracking without liquid script bloat.</li>
          <li><strong>Metafields and Metaobjects:</strong> Custom data architecture without third-party app bloat.</li>
          <li><strong>Abandoned Checkout Timing:</strong> Triggering recovery emails within 1-2 hours.</li>
          <li><strong>Homepage SEO Preferences:</strong> Optimized title and meta tags in Online Store Preferences.</li>
        </ol>
      </article>
    `
  },
  "2": {
    id: "2",
    slug: "shopify-speed-optimization",
    title: "How to Speed Up Your Shopify Store in 2026 | Sheun Hub",
    heading: "How to Speed Up Your Shopify Store in 2026 (Step by Step)",
    description: "Step-by-step guide to Shopify speed optimization and Core Web Vitals. Eliminate script bloat, lazy-load assets, and achieve sub-1.5s mobile load times.",
    keywords: "Shopify Speed Optimization, Core Web Vitals Shopify, improve Shopify pagespeed, Shopify developer speed, Shopify speed optimization, Shopify speed expert",
    category: "Shopify Tips",
    datePublished: "2026-04-10T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-2.jpg",
    excerpt: "Mobile conversion rates are directly proportional to page load speeds. Our performance framework covers server-side Liquid logic, AVIF image formats, and script pruning for <1.5s load times.",
    contentHtml: `
      <article>
        <h1>How to Speed Up Your Shopify Store in 2026 (Step by Step)</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on April 10, 2026 | Category: Shopify Tips</p>
        <p>Slow Shopify stores lose customers before they even see your products. Every 1-second delay in page load time decreases conversion rates by up to 20%. In this comprehensive guide, we show you how to optimize Shopify Core Web Vitals, prune tracking script bloat, and achieve sub-1.5 second loading times on mobile devices.</p>
        <h2>Actionable Steps for Shopify Speed</h2>
        <ul>
          <li><strong>Audit App Scripts:</strong> Remove orphan JavaScript from uninstalled apps lingering in theme.liquid.</li>
          <li><strong>Native Image Optimization:</strong> Use Shopify Liquid <code>image_tag</code> with srcset, sizes, and native loading="lazy".</li>
          <li><strong>Font Display Swap:</strong> Prevent layout shift (CLS) with preloaded web fonts and font-display: swap.</li>
          <li><strong>Web Pixels API Migration:</strong> Move third-party tracking scripts into Shopify sandboxed Web Pixels.</li>
        </ul>
      </article>
    `
  },
  "3": {
    id: "3",
    slug: "best-dropshipping-apps",
    title: "The Best Shopify Apps for Dropshipping Stores in 2026 | Sheun Hub",
    heading: "The Best Shopify Apps for Dropshipping Stores in 2026",
    description: "Discover the top Shopify dropshipping apps in 2026. Compare sourcing platforms, inventory sync tools, custom packaging solutions, and automated order fulfillment.",
    keywords: "Shopify Dropshipping Apps, best sourcing tools, dropshipping builder, Shopify store setup, e-commerce automation, Shopify integration",
    category: "Dropshipping",
    datePublished: "2026-04-08T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-3.jpg",
    excerpt: "Efficiency is the path to profit in a competitive ad market. We analyze the technical Core Four ecosystem: Zendrop, Loox, ReConvert, and Klaviyo for lifecycle retention.",
    contentHtml: `
      <article>
        <h1>The Best Shopify Apps for Dropshipping Stores in 2026</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on April 8, 2026 | Category: Dropshipping</p>
        <p>Discover the definitive collection of vetted Shopify dropshipping apps for product sourcing, automated order fulfillment, high-converting social proof, and post-purchase customer retention.</p>
        <h2>Top Recommended Dropshipping Stack</h2>
        <ul>
          <li><strong>Zendrop & AutoDS:</strong> Fast US/EU product sourcing and automated tracking synchronization.</li>
          <li><strong>Loox & Judge.me:</strong> Photo reviews with Google Rich Snippets schema integration.</li>
          <li><strong>ReConvert:</strong> Post-purchase thank you page upsells with one-click checkout.</li>
          <li><strong>Klaviyo:</strong> Automated email flows for abandoned checkouts, browse abandonment, and VIP retention.</li>
        </ul>
      </article>
    `
  },
  "4": {
    id: "4",
    slug: "fashion-dropshipping-guide",
    title: "Fashion Dropshipping Shopify Store Design & Strategy | Sheun Hub",
    heading: "How to Build a Profitable Fashion Dropshipping Store on Shopify",
    description: "Complete blueprint for building a high-converting fashion dropshipping store on Shopify. Supplier strategies, custom Liquid theme design, and social proof tactics.",
    keywords: "Fashion Dropshipping Shopify, Shopify dropshipping builder, custom clothing store, fashion e-commerce expert, fashion Shopify developer",
    category: "Dropshipping",
    datePublished: "2026-04-05T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-4.jpg",
    excerpt: "Fashion requires a different architectural DNA. From multi-variant image handling to architecting an influencer-ready storefront, we break down the strategic blueprint.",
    contentHtml: `
      <article>
        <h1>How to Build a Profitable Fashion Dropshipping Store on Shopify</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on April 5, 2026 | Category: Dropshipping</p>
        <p>The fashion e-commerce vertical demands elevated aesthetics, mobile-first product galleries, size chart precision, and strategic influencer seeding funnels to succeed in today's landscape.</p>
        <h2>Key Strategic Pillars for Fashion Stores</h2>
        <ul>
          <li><strong>Aesthetic Theme Architecture:</strong> Editorial typography, high-res lifestyle galleries, and sticky Add to Cart bars.</li>
          <li><strong>Accurate Size Chart Drawers:</strong> Eliminate the #1 reason for apparel returns with custom modal size guides.</li>
          <li><strong>Variant Swatches:</strong> Custom Liquid color and fabric swatches that update product imagery seamlessly.</li>
          <li><strong>Influencer & UGC Funnels:</strong> Integrating TikTok shop feeds and Instagram creator lookbooks on product pages.</li>
        </ul>
      </article>
    `
  },
  "5": {
    id: "5",
    slug: "woocommerce-to-shopify-migration",
    title: "WooCommerce to Shopify Migration SEO Checklist 2026 | Sheun Hub",
    heading: "How to Migrate from WooCommerce to Shopify Without Losing SEO",
    description: "Migrate WooCommerce to Shopify without losing Google search rankings. Complete step-by-step SEO checklist, URL 301 mapping, and expert migration services.",
    keywords: "migrate WooCommerce to Shopify, WooCommerce to Shopify migration, Shopify migration expert, WooCommerce to Shopify SEO checklist, ecommerce migration services",
    category: "Shopify Tips",
    datePublished: "2026-03-28T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-5.jpg",
    excerpt: "Migrating platforms should accelerate your sales, not destroy your hard-earned search rankings. Follow our battle-tested URL mapping and SEO preservation protocol.",
    contentHtml: `
      <article>
        <h1>How to Migrate from WooCommerce to Shopify Without Losing SEO</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on March 28, 2026 | Category: Shopify Tips</p>
        <p>A step-by-step checklist to safely migrate products, customer histories, blog archives, and SEO rankings from WordPress / WooCommerce to Shopify with zero downtime.</p>
        <h2>The 5-Phase Migration Protocol</h2>
        <ol>
          <li><strong>Pre-Migration URL Crawl:</strong> Export all existing WooCommerce URLs, meta titles, descriptions, and canonicals.</li>
          <li><strong>301 Redirect Mapping:</strong> Map /product/item-name to /products/item-name and category archives cleanly.</li>
          <li><strong>Data Cleansing & Import:</strong> Import customer records, product variant matrices, and order history via CSV / Matrixify.</li>
          <li><strong>Tracking & Pixels Reconnection:</strong> Verify GA4, Google Search Console, and Meta Pixel events in Shopify.</li>
          <li><strong>Post-Launch Audit:</strong> Monitor Google Search Console 404 reports and resolve crawl errors within 24 hours.</li>
        </ol>
      </article>
    `
  },
  "6": {
    id: "6",
    slug: "shopify-seo-guide",
    title: "Shopify SEO in 2026: The Beginner's Complete Guide | Sheun Hub",
    heading: "Shopify SEO in 2026: The Beginner's Complete Guide",
    description: "Step-by-step technical and on-page Shopify SEO checklist. Learn to optimize collections, override metadata, configure rich schemas, and drive organic traffic.",
    keywords: "Shopify SEO Guide, Shopify SEO expert, Shopify SEO specialist, technical Shopify SEO, rank Shopify store, Shopify SEO consultant, Shopify optimization",
    category: "SEO",
    datePublished: "2026-03-25T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-6.jpg",
    excerpt: "Organic search traffic converts at a much higher rate than cold ad traffic. Learn how to rank your collection pages, optimize product schemas, and earn top Google rankings.",
    contentHtml: `
      <article>
        <h1>Shopify SEO in 2026: The Beginner's Complete Guide</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on March 25, 2026 | Category: SEO</p>
        <p>Master the fundamentals of on-page, technical, and architectural SEO on Shopify to generate high-intent organic traffic that converts into paying customers.</p>
        <h2>Core Focus Areas</h2>
        <ul>
          <li><strong>Collection Architecture:</strong> Keyword-targeted collection URLs, custom description copy, and internal linking.</li>
          <li><strong>Product Schema Markup:</strong> Injecting valid Schema.org Product, Offer, AggregateRating, and Brand schemas.</li>
          <li><strong>URL Canonicalization:</strong> Fixing Shopify duplicate URL issue (/collections/name/products/item vs /products/item).</li>
          <li><strong>Speed & Mobile Optimization:</strong> Achieving top Lighthouse performance for Google mobile-first indexing.</li>
        </ul>
      </article>
    `
  },
  "7": {
    id: "7",
    slug: "leveraging-shopify-markets",
    title: "How to Leverage Shopify Markets for International Sales | Sheun Hub",
    heading: "Leveraging Shopify Markets for International Sales",
    description: "Scale your store globally with Shopify Markets. Configure custom pricing, duties calculation, localized SEO, and multi-currency checkouts for international sales.",
    keywords: "Shopify Markets guide, international Shopify setup, Shopify multi-currency, Shopify expert, Shopify partner, Shopify developer",
    category: "Shopify Tips",
    datePublished: "2026-03-20T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-7.jpg",
    excerpt: "Expanding into international markets is the fastest route to scale. Master currency conversion rules, country-specific pricing, and localized checkout experiences.",
    contentHtml: `
      <article>
        <h1>Leveraging Shopify Markets for International Sales</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on March 20, 2026 | Category: Shopify Tips</p>
        <p>Unlock global revenue by mastering currency conversion, language localization, and seamless international shipping strategies perfectly integrated into Shopify.</p>
        <h2>Key International Configurations</h2>
        <ul>
          <li><strong>Localized Pricing & Rounding:</strong> Set specific currency multipliers and clean price endings for global markets.</li>
          <li><strong>Duties & Tax Calculation (DDP):</strong> Prevent customs delays and unexpected fees at the customer's doorstep.</li>
          <li><strong>Subfolder vs Subdomain Routing:</strong> Optimize hreflang tags and international SEO architecture.</li>
          <li><strong>Local Payment Methods:</strong> Enable iDEAL, Bancontact, Klarna, and Sofort in key European countries.</li>
        </ul>
      </article>
    `
  },
  "8": {
    id: "8",
    slug: "shopify-not-converting",
    title: "Why Your Shopify Store Isn't Selling: 8 Conversion Killers | Sheun Hub",
    heading: "Why Your Shopify Store Isn't Selling (And How to Fix It)",
    description: "Is your Shopify storefront getting traffic but no sales? Fix low Shopify conversion rates, checkout drop-offs, and trust leaks with our conversion blueprint.",
    keywords: "Shopify store not converting, Shopify conversion optimization, e-commerce CRO audit, fix checkout drop-off, Shopify checkout audit, Shopify CRO expert",
    category: "CRO",
    datePublished: "2026-03-15T08:00:00Z",
    dateModified: "2026-09-21T08:00:00Z",
    image: "https://www.sheun.online/blog/blog-8.jpg",
    excerpt: "You're driving traffic, but visitors leave without buying. Identify the 8 silent friction points causing cart abandonment and learn how to fix them for maximum conversions.",
    contentHtml: `
      <article>
        <h1>Why Your Shopify Store Isn't Selling (And How to Fix It)</h1>
        <p>By Emmanuel Adedayo (Sheun) | Published on March 15, 2026 | Category: CRO</p>
        <p>A deep-dive investigation into the 8 conversion killers that cause visitors to bounce before completing their checkout, with concrete fixes for store owners.</p>
        <h2>The 8 Critical Conversion Killers</h2>
        <ol>
          <li><strong>Weak Value Proposition:</strong> Unclear hero copy that fails to communicate benefits in 3 seconds.</li>
          <li><strong>Missing Trust Signals:</strong> No verified reviews, lack of physical address, or generic badges.</li>
          <li><strong>Poor Product Imagery:</strong> Low-res images without lifestyle context or zoom capability.</li>
          <li><strong>Confusing Navigation:</strong> Cluttered menus that hide core product collections.</li>
          <li><strong>Mobile Speed Wall:</strong> 4+ second load times caused by uncompressed images and app script bloat.</li>
          <li><strong>Hidden Shipping Fees:</strong> Unexpected shipping costs revealed late on the final checkout screen.</li>
          <li><strong>Lack of Social Proof:</strong> Absence of real customer feedback, photos, and UGC videos.</li>
          <li><strong>Friction in Checkout:</strong> Mandatory account creation or redundant address form fields.</li>
        </ol>
      </article>
    `
  }
};

const categoryOverviewPages = {
  "/shopify-migration": {
    title: "Shopify Migration Services | WooCommerce, Wix, WordPress, Squarespace & Etsy | Sheun Hub",
    heading: "Move Your Online Store to Shopify Without Compromising Your Business",
    description: "Structured Shopify migration services for established merchants moving from WooCommerce, Wix, WordPress, Squarespace, or Etsy with 301 redirect planning and SEO attention.",
    keywords: "Shopify migration services, WooCommerce to Shopify, Wix to Shopify, WordPress to Shopify, Squarespace to Shopify, Etsy to Shopify, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Move Your Online Store to Shopify Without Compromising Your Business</h1>
        <p>Sheun Hub helps e-commerce businesses migrate products, variations, SKUs, collections, customer records, supported historical orders, pages, and SEO metadata to Shopify.</p>
        <h2>Platform-Specific Migration Services</h2>
        <ul>
          <li><a href="/shopify-migration/woocommerce-to-shopify">WooCommerce to Shopify Migration</a></li>
          <li><a href="/shopify-migration/wix-to-shopify">Wix to Shopify Migration</a></li>
          <li><a href="/shopify-migration/wordpress-to-shopify">WordPress to Shopify Migration</a></li>
          <li><a href="/shopify-migration/squarespace-to-shopify">Squarespace to Shopify Migration</a></li>
          <li><a href="/shopify-migration/etsy-to-shopify">Etsy to Shopify Migration</a></li>
        </ul>
      </article>
    `
  },
  "/shopify-development": {
    title: "Shopify Store Development & Custom Liquid Services | Sheun Hub",
    heading: "Shopify Store Development & Custom Storefront Architecture",
    description: "Online Store 2.0 store builds, dropshipping setups, custom Liquid sections, Shopify Plus engineering, and app integrations by Sheun Hub.",
    keywords: "Shopify store development, Shopify Liquid developer, Shopify Plus development, Shopify store setup, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Shopify Store Development &amp; Custom Storefront Architecture</h1>
        <p>Build, customize, and structure Shopify storefronts built around Online Store 2.0 best practices and maintainable Liquid code.</p>
        <ul>
          <li><a href="/services/setup">Shopify Store Setup</a></li>
          <li><a href="/services/dropshipping">Dropshipping Store Build</a></li>
          <li><a href="/services/custom">Custom Shopify Liquid Development</a></li>
          <li><a href="/services/plus">Shopify Plus Development &amp; Upgrades</a></li>
          <li><a href="/services/apps">App Configuration &amp; Integrations</a></li>
        </ul>
      </article>
    `
  },
  "/shopify-maintenance": {
    title: "Shopify Maintenance, Bug Fixing & Technical Support | Sheun Hub",
    heading: "Shopify Maintenance & Technical Store Support",
    description: "Dependable Shopify bug fixing, theme troubleshooting, app conflict resolution, and ongoing technical support from Sheun Hub.",
    keywords: "Shopify maintenance, Shopify bug fixing, Shopify theme troubleshooting, Shopify app conflict resolution, Shopify technical support",
    type: "website",
    contentHtml: `
      <article>
        <h1>Shopify Maintenance &amp; Technical Store Support</h1>
        <p>Resolve broken Liquid code, theme display bugs, app script conflicts, and recurring technical bottlenecks safely in staging themes.</p>
        <ul>
          <li><a href="/services/bug">Shopify Bug Fixing</a></li>
          <li><a href="/services/theme-troubleshooting">Theme Troubleshooting</a></li>
          <li><a href="/services/app-conflicts">App Conflict Resolution</a></li>
          <li><a href="/services/technical-support">Ongoing Technical Store Support</a></li>
        </ul>
      </article>
    `
  },
  "/shopify-optimization": {
    title: "Shopify SEO, Speed & Conversion Optimization | Sheun Hub",
    heading: "Shopify Growth, SEO & Performance Optimization",
    description: "Technical Shopify SEO, storefront speed cleanup, and conversion rate UX improvements designed to strengthen visibility and buyer clarity.",
    keywords: "Shopify SEO, Shopify speed optimization, Shopify CRO, technical Shopify optimization, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Shopify Growth, SEO &amp; Performance Optimization</h1>
        <p>Strengthen organic search foundations, streamline mobile loading behavior, and remove storefront UX friction.</p>
        <ul>
          <li><a href="/services/seo">Shopify SEO Optimization</a></li>
          <li><a href="/services/speed">Shopify Speed &amp; Performance Optimization</a></li>
          <li><a href="/services/cro">Conversion Rate Optimization (CRO)</a></li>
          <li><a href="/shopify-seo-sprint">Shopify SEO Sprint</a></li>
          <li><a href="/shopify-store-audit">Shopify Store Audit</a></li>
        </ul>
      </article>
    `
  },
  "/marketing-retention": {
    title: "E-Commerce Marketing & Customer Retention Systems | Sheun Hub",
    heading: "E-Commerce Marketing & Customer Retention",
    description: "Email and SMS lifecycle workflows, paid social campaign alignment, and creator or affiliate retention systems connected cleanly to Shopify.",
    keywords: "Shopify email marketing, Shopify retention, paid ads storefront alignment, creator affiliate systems",
    type: "website",
    contentHtml: `
      <article>
        <h1>E-Commerce Marketing &amp; Customer Retention</h1>
        <p>Support repeat purchases and acquisition funnels once your Shopify storefront foundation, speed, and tracking are in place.</p>
        <ul>
          <li><a href="/services/email-marketing">Email &amp; SMS Marketing Automation</a></li>
          <li><a href="/services/paid-ads">Paid Ads &amp; Social Funnels</a></li>
          <li><a href="/services/influencer-affiliate">Influencer &amp; Affiliate Systems</a></li>
        </ul>
      </article>
    `
  }
};

const migrationPages = {
  "/shopify-migration/woocommerce-to-shopify": {
    title: "WooCommerce to Shopify Migration Service | SEO & Data Mapping | Sheun Hub",
    heading: "WooCommerce to Shopify Migration Built for Established Stores",
    description: "Move products, variants, customer records, supported historical orders, and mapped 301 URL redirects from WooCommerce to Shopify with Sheun Hub.",
    keywords: "WooCommerce to Shopify migration, migrate WooCommerce to Shopify, WooCommerce 301 redirects, Sheun Hub",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    contentHtml: `
      <article>
        <h1>WooCommerce to Shopify Migration Built for Established Stores</h1>
        <p>Transition away from plugin maintenance, hosting patches, and fragile WordPress checkout stacks into reliable Shopify architecture with 301 URL mapping and catalog verification.</p>
        <p><a href="/shopify-migration">Back to Shopify Migration Hub</a> | <a href="/apply?service=woocommerce-to-shopify">Request Migration Quote</a></p>
      </article>
    `
  },
  "/shopify-migration/wix-to-shopify": {
    title: "Wix to Shopify Migration Service | Clean OS 2.0 Rebuild | Sheun Hub",
    heading: "Move From Wix Stores to Scalable Shopify Infrastructure",
    description: "Migrate products, variants, images, pages, and SEO redirects from Wix to a structured Online Store 2.0 Shopify storefront.",
    keywords: "Wix to Shopify migration, move Wix store to Shopify, Wix redirect mapping, Sheun Hub",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    contentHtml: `
      <article>
        <h1>Move From Wix Stores to Scalable Shopify Infrastructure</h1>
        <p>Rebuild Wix storefront layouts in clean Online Store 2.0 sections while migrating catalog records and planning 301 redirects for legacy Wix URL paths.</p>
        <p><a href="/shopify-migration">Back to Shopify Migration Hub</a> | <a href="/apply?service=wix-to-shopify">Request Migration Quote</a></p>
      </article>
    `
  },
  "/shopify-migration/wordpress-to-shopify": {
    title: "WordPress to Shopify Migration Service | Content & Store Setup | Sheun Hub",
    heading: "Transition Your WordPress Site & Content Into Shopify",
    description: "Move WordPress editorial articles, pages, clean HTML content, and permalink redirects alongside a structured Shopify store build.",
    keywords: "WordPress to Shopify migration, WordPress permalink redirects Shopify, move WordPress blog to Shopify, Sheun Hub",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    contentHtml: `
      <article>
        <h1>Transition Your WordPress Site &amp; Content Into Shopify</h1>
        <p>Convert WordPress pages, editorial archives, stripped page-builder shortcodes, and permalink rules cleanly into Shopify pages, blogs, and storefront templates.</p>
        <p><a href="/shopify-migration">Back to Shopify Migration Hub</a> | <a href="/apply?service=wordpress-to-shopify">Request Migration Quote</a></p>
      </article>
    `
  },
  "/shopify-migration/squarespace-to-shopify": {
    title: "Squarespace to Shopify Migration Service | Design & Catalog Move | Sheun Hub",
    heading: "Squarespace to Shopify Migration Preserving Brand Aesthetic",
    description: "Migrate Squarespace products, digital or physical catalog fields, editorial pages, and 301 redirects to Shopify cleanly.",
    keywords: "Squarespace to Shopify migration, migrate Squarespace store to Shopify, Squarespace 301 mapping, Sheun Hub",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    contentHtml: `
      <article>
        <h1>Squarespace to Shopify Migration Preserving Brand Aesthetic</h1>
        <p>Keep editorial visual restraint while gaining Shopify inventory logic, multi-currency markets, and scalable e-commerce checkout capabilities.</p>
        <p><a href="/shopify-migration">Back to Shopify Migration Hub</a> | <a href="/apply?service=squarespace-to-shopify">Request Migration Quote</a></p>
      </article>
    `
  },
  "/shopify-migration/etsy-to-shopify": {
    title: "Etsy to Shopify Migration Service | Independent Brand Store | Sheun Hub",
    heading: "Expand Beyond Etsy Into Your Own Branded Shopify Store",
    description: "Move Etsy product listings, variation matrices, SKU fields, and images onto an independent Shopify store you own and control.",
    keywords: "Etsy to Shopify migration, move Etsy shop to Shopify, independent ecommerce brand, Sheun Hub",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    contentHtml: `
      <article>
        <h1>Expand Beyond Etsy Into Your Own Branded Shopify Store</h1>
        <p>Turn marketplace listings and variation matrices into clean Shopify products, collections, and independent customer retention workflows.</p>
        <p><a href="/shopify-migration">Back to Shopify Migration Hub</a> | <a href="/apply?service=etsy-to-shopify">Request Migration Quote</a></p>
      </article>
    `
  }
};

const servicePages = {
  "setup": {
    title: "Shopify Store Setup Services | Online Store 2.0 | Sheun Hub",
    heading: "Shopify Store Setup & Complete Launch Readiness",
    description: "Structured Shopify store setup covering theme implementation, catalog collections, payment and shipping configuration, responsive QA, and launch checks.",
    keywords: "Shopify Store Setup, Shopify store build, Online Store 2.0 setup, Sheun Hub",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    path: "/services/setup"
  },
  "dropshipping": {
    title: "Shopify Dropshipping Store Build | Sheun Hub",
    heading: "Structured Shopify Dropshipping Store Builds",
    description: "Clean Shopify dropshipping storefront architecture with reliable supplier workflow setup, product organization, and clear mobile UX.",
    keywords: "Shopify Dropshipping Store, dropshipping storefront setup, supplier integration, Sheun Hub",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    path: "/services/dropshipping"
  },
  "custom": {
    title: "Custom Shopify Liquid Development & OS 2.0 Sections | Sheun Hub",
    heading: "Custom Shopify Liquid Theme Development",
    description: "Custom Shopify Liquid sections, Metaobjects, dynamic product templates, and tailored storefront behavior without unnecessary app bloat.",
    keywords: "custom Shopify development, Shopify Liquid developer, custom theme sections, Sheun Hub",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    path: "/services/custom"
  },
  "plus": {
    title: "Shopify Plus Development & Storefront Upgrades | Sheun Hub",
    heading: "Shopify Plus Development & Technical Upgrades",
    description: "Shopify Plus storefront customizations, Checkout Extensibility blocks, international market workflows, and B2B catalog configurations.",
    keywords: "Shopify Plus developer, Checkout Extensibility, Shopify Plus upgrades, Sheun Hub",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    path: "/services/plus"
  },
  "apps": {
    title: "Shopify App Configuration & Integrations | Sheun Hub",
    heading: "Shopify App Configuration & Storefront Integrations",
    description: "Clean third-party app selection, configuration, theme integration, and script hygiene so Shopify storefronts stay maintainable.",
    keywords: "Shopify app configuration, Shopify integrations, storefront apps, Sheun Hub",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    path: "/services/apps"
  },
  "bug": {
    title: "Shopify Bug Fixing & Code Troubleshooting | Sheun Hub",
    heading: "Shopify Bug Fixing & Technical Troubleshooting",
    description: "Targeted diagnosis and repair for broken Liquid code, unresponsive cart drawers, layout regressions, and theme template errors.",
    keywords: "Shopify bug fixing, fix Shopify Liquid error, Shopify technical repair, Sheun Hub",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    path: "/services/bug"
  },
  "theme-troubleshooting": {
    title: "Shopify Theme Troubleshooting & Layout Repairs | Sheun Hub",
    heading: "Shopify Theme Troubleshooting & Mobile Layout Fixes",
    description: "Resolve broken theme sections, CSS layout shifts, responsive navigation glitches, and Shopify OS 2.0 upgrade regressions safely.",
    keywords: "Shopify theme troubleshooting, fix Shopify theme layout, Liquid template repair, Sheun Hub",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    path: "/services/theme-troubleshooting"
  },
  "app-conflicts": {
    title: "Shopify App Conflict Resolution & Script Cleanup | Sheun Hub",
    heading: "Shopify App Conflict Resolution",
    description: "Isolate JavaScript collisions, duplicate tracking snippets, and uninstalled app leftovers breaking your Shopify theme or cart behavior.",
    keywords: "Shopify app conflict resolution, remove leftover Shopify app code, fix storefront JS conflict, Sheun Hub",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    path: "/services/app-conflicts"
  },
  "technical-support": {
    title: "Ongoing Shopify Technical Support & Store Maintenance | Sheun Hub",
    heading: "Ongoing Technical Store Support for Shopify",
    description: "Dependable ongoing Shopify maintenance covering theme updates, QA checks before product drops, template adjustments, and technical support.",
    keywords: "Shopify ongoing technical support, Shopify maintenance partner, store updates QA, Sheun Hub",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    path: "/services/technical-support"
  },
  "seo": {
    title: "Technical Shopify SEO Optimization Services | Sheun Hub",
    heading: "Technical Shopify SEO & Store Search Optimization",
    description: "Shopify SEO metadata cleanup, structured collection headings, Product schema markup, internal linking, and indexability hygiene.",
    keywords: "Shopify SEO services, technical Shopify SEO, Shopify metadata cleanup, Sheun Hub",
    categoryName: "Shopify Growth & Optimization",
    categoryPath: "/shopify-optimization",
    path: "/services/seo"
  },
  "speed": {
    title: "Shopify Speed & Performance Optimization | Sheun Hub",
    heading: "Shopify Speed & Performance Cleanup",
    description: "Audit heavy scripts, clean leftover app snippets, optimize hero and catalog image delivery, and improve Shopify Core Web Vitals.",
    keywords: "Shopify speed optimization, improve Shopify pagespeed, Core Web Vitals cleanup, Sheun Hub",
    categoryName: "Shopify Growth & Optimization",
    categoryPath: "/shopify-optimization",
    path: "/services/speed"
  },
  "cro": {
    title: "Shopify Conversion Rate Optimization (CRO) | Sheun Hub",
    heading: "Shopify Conversion Rate Optimization & UX Refinement",
    description: "Identify storefront friction points across navigation, product pages, cart drawers, and mobile buying flows with practical UX updates.",
    keywords: "Shopify CRO, Shopify UX optimization, product page improvements, Sheun Hub",
    categoryName: "Shopify Growth & Optimization",
    categoryPath: "/shopify-optimization",
    path: "/services/cro"
  },
  "email-marketing": {
    title: "Shopify Email & SMS Retention Marketing | Sheun Hub",
    heading: "Shopify Email & SMS Marketing Automation",
    description: "Connect lifecycle flows including welcome series, browse abandonment, cart recovery, and post-purchase retention cleanly to Shopify.",
    keywords: "Shopify email marketing, lifecycle automation, SMS retention Shopify, Sheun Hub",
    categoryName: "Marketing & Customer Retention",
    categoryPath: "/marketing-retention",
    path: "/services/email-marketing"
  },
  "paid-ads": {
    title: "Shopify Paid Ads & Social Funnel Alignment | Sheun Hub",
    heading: "Shopify Paid Ads & Social Landing Alignment",
    description: "Align product feed hygiene, tracking tags, and landing page clarity for paid acquisition campaigns on Shopify.",
    keywords: "Shopify paid ads alignment, Shopify product feed, landing page UX, Sheun Hub",
    categoryName: "Marketing & Customer Retention",
    categoryPath: "/marketing-retention",
    path: "/services/paid-ads"
  },
  "influencer-affiliate": {
    title: "Shopify Influencer & Affiliate Retention Systems | Sheun Hub",
    heading: "Shopify Influencer & Affiliate Systems",
    description: "Integrate referral codes, affiliate attribution tracking apps, and UGC storefront sections cleanly into your Shopify store.",
    keywords: "Shopify affiliate system, influencer tracking Shopify, creator UGC Shopify, Sheun Hub",
    categoryName: "Marketing & Customer Retention",
    categoryPath: "/marketing-retention",
    path: "/services/influencer-affiliate"
  }
};

const mainPages = {
  "/": {
    title: "Shopify Development & E-Commerce Growth | Sheun Hub",
    heading: "Shopify Development & E-Commerce Growth",
    description: "Sheun Hub helps businesses build, migrate, optimize, and grow their Shopify stores with custom development, Shopify SEO, store optimization, and ongoing support.",
    keywords: "Shopify Development, E-Commerce Growth, Shopify Migration, Shopify SEO, Store Optimization, Sheun Hub",
    type: "website"
  },
  "/about": {
    title: "About Sheun Hub | Shopify Migration & Development Studio",
    heading: "About Sheun Hub and Lead Developer Emmanuel Adedayo",
    description: "Learn about Sheun Hub, led by Shopify Partner Emmanuel Adedayo, helping international merchants migrate to Shopify and maintain reliable stores.",
    keywords: "About Sheun Hub, Emmanuel Adedayo, Shopify Partner, Shopify Migration Specialist",
    type: "website"
  },
  "/services": {
    title: "All Shopify Services | 5 Core Categories | Sheun Hub",
    heading: "Shopify Migration, Development, Maintenance & Optimization Services",
    description: "Explore all five Shopify service categories from Sheun Hub: Shopify Migration, Store Development, Maintenance and Support, Optimization, and Retention.",
    keywords: "Shopify services, Shopify migration, Shopify store development, Shopify maintenance, Sheun Hub",
    type: "website"
  },
  "/portfolio": {
    title: "Shopify Storefront Portfolio & Concept Designs | Sheun Hub",
    heading: "Shopify Storefront Portfolio and Design Case Studies",
    description: "Storefront designs and architecture concepts built by Sheun Hub across beauty, skincare, apparel, and pet care.",
    keywords: "Shopify portfolio, Shopify storefront designs, ecommerce examples, Sheun Hub",
    type: "website"
  },
  "/calculator": {
    title: "Shopify Store ROI Calculator | Sheun Hub",
    heading: "E-Commerce Conversion and Profit Simulator",
    description: "Explore how conversion rate improvements affect monthly store revenue and net profit projections.",
    keywords: "Shopify calculator, ecommerce conversion simulator, Sheun Hub",
    type: "website"
  },
  "/apply": {
    title: "Request a Shopify Migration or Development Quote | Sheun Hub",
    heading: "Request a Project Quote from Sheun Hub",
    description: "Submit your migration platform, catalog size, or Shopify development brief to receive a tailored proposal from Sheun Hub.",
    keywords: "Request Shopify Quote, Shopify Migration Quote, Hire Shopify Developer, Sheun Hub",
    type: "website"
  },
  "/blog": {
    title: "Shopify Guides, Migration Checklists & Insights | Sheun Hub",
    heading: "Shopify Guides, Checklists and Technical Insights",
    description: "Practical articles on Shopify migration, technical SEO, speed optimization, Shopify settings, and 2027 store readiness from Sheun Hub.",
    keywords: "Shopify blog, Shopify migration guides, Shopify speed guide, Prepare Your Ecommerce Store for 2027, Sheun Hub",
    type: "blog"
  },
  "/blog/prepare-ecommerce-store-for-2027": {
    title: "Prepare Your E-commerce Store for 2027 | Technical Readiness Guide | Sheun Hub",
    heading: "Prepare Your E-commerce Store for 2027",
    description: "Technical readiness checklist for e-commerce brands planning a Shopify migration, Online Store 2.0 upgrade, speed cleanup, or international Markets rollout.",
    keywords: "Prepare Your E-commerce Store for 2027, Shopify migration planning, Online Store 2.0 checklist, Shopify Markets readiness, Sheun Hub",
    type: "article",
    contentHtml: `
      <article>
        <h1>Prepare Your E-commerce Store for 2027</h1>
        <p>By Emmanuel Adedayo | Sheun Hub Seasonal Technical Readiness Guide</p>
        <p>A practical checklist for auditing legacy platform constraints, migrating cleanly to Shopify, upgrading to Online Store 2.0, cleaning leftover scripts, verifying canonicals and structured data, and preparing international shipping and tax settings.</p>
        <nav>
          <a href="/shopify-migration">Shopify Migration Hub</a> |
          <a href="/shopify-development">Shopify Store Development</a> |
          <a href="/shopify-optimization">Shopify Growth &amp; Optimization</a>
        </nav>
      </article>
    `
  },
  "/christmas-2027": {
    title: "Christmas Shopify Offer ($147 Store Upgrade) | Sheun Hub",
    heading: "Give Your Shopify Store a Stronger Start in 2027.",
    description: "Upgrade your Shopify store this Christmas for $147 USD (originally $259). Shopify migration, redesign, SEO, speed optimization, and CRO by Sheun Hub.",
    keywords: "Christmas Shopify offer, Shopify store upgrade 2027, Shopify migration, Shopify development, Shopify SEO, Shopify speed optimization, Sheun Hub",
    image: "https://www.sheun.online/christmas/hero-banner.webp",
    type: "website",
    contentHtml: `
      <main>
        <section>
          <h1>Give Your Shopify Store a Stronger Start in 2027.</h1>
          <p>Make this Christmas an opportunity to improve your store, strengthen customer experience and prepare for the year ahead.</p>
          <p><a href="#christmas-services">Explore Our Services</a> | <a href="#claim-offer">Claim Your Christmas Offer</a></p>
        </section>
        <section id="christmas-offer">
          <h2>Your Christmas Store Upgrade</h2>
          <p>Original price: $259 | Christmas promotional price: $147 USD</p>
          <p><a href="#claim-offer">Claim Your Offer</a></p>
        </section>
        <section id="christmas-services">
          <h2>Our Services for Growing Shopify Brands ($147 USD, regularly $259)</h2>
          <ul>
            <li>$147 - Shopify Migration (regularly $259)</li>
            <li>$147 - Shopify Development and Redesign (regularly $259)</li>
            <li>$147 - Shopify Store Optimization (regularly $259)</li>
            <li>$147 - Shopify SEO (regularly $259)</li>
            <li>$147 - Store Speed Improvement (regularly $259)</li>
            <li>$147 - Conversion Rate Optimization (regularly $259)</li>
          </ul>
        </section>
        <section>
          <h2>Why Sheun Hub?</h2>
          <p>Sheun Hub is a dedicated Shopify development and e-commerce growth studio focused on helping international online stores migrate cleanly, improve theme architecture, and strengthen buyer conversion paths.</p>
          <p><a href="https://www.sheun.online">Visit Sheun Hub Website</a> | <a href="https://www.linkedin.com/in/sheun-hub-26b876321">View LinkedIn</a></p>
        </section>
        <section id="claim-offer">
          <h2>Claim Your Christmas Offer ($147 USD)</h2>
          <p>Submit your store details via the Christmas offer form or email sheunhost@gmail.com to get started.</p>
        </section>
      </main>
    `
  },
  "/contact": {
    title: "Contact Sheun Hub | Shopify Migration & Development Studio",
    heading: "Contact Sheun Hub",
    description: "Get in touch with Sheun Hub for Shopify migration quotes, custom store builds, maintenance support, or store audits.",
    keywords: "contact Shopify developer, Shopify migration quote, Sheun Hub contact",
    type: "website"
  },
  "/privacy-policy": {
    title: "Privacy Policy | Sheun Hub",
    heading: "Privacy Policy for Sheun Hub",
    description: "Privacy policy and data handling practices for Sheun Hub.",
    keywords: "privacy policy Sheun Hub",
    type: "website"
  },
  "/terms-of-service": {
    title: "Terms of Service | Sheun Hub",
    heading: "Terms of Service for Sheun Hub",
    description: "Terms of service and engagement agreements for Sheun Hub clients and visitors.",
    keywords: "terms of service Sheun Hub",
    type: "website"
  },
  "/shopify-seo-sprint": {
    title: "48-Hour Shopify SEO Sprint | Rapid Ranking Growth | Sheun Hub",
    heading: "48-Hour Shopify SEO Sprint for High-Intent Organic Traffic",
    description: "Fix indexing issues, metadata errors, and technical bottlenecks in 48 hours with our specialized Shopify SEO Sprint.",
    keywords: "Shopify SEO Sprint, 48 hour SEO, Shopify technical SEO fix, rapid Shopify ranking",
    type: "website"
  },
  "/shopify-store-audit": {
    title: "48-Hour Shopify Store Audit | CRO & Technical Health | Sheun Hub",
    heading: "48-Hour Shopify Store Audit and CRO Health Check",
    description: "Comprehensive 48-hour Shopify audit uncovering conversion leaks, speed bottlenecks, and configuration oversights.",
    keywords: "Shopify store audit, ecommerce audit, Shopify CRO audit, 48 hour audit",
    type: "website"
  },
  "/shopify-not-converting": {
    title: "Why Your Shopify Store Isn't Selling: 8 Conversion Killers | Sheun Hub",
    heading: "Why Your Shopify Store Isn't Selling (And How to Fix It)",
    description: "Is your Shopify storefront getting traffic but no sales? Fix low Shopify conversion rates, checkout drop-offs, and trust leaks with our conversion blueprint.",
    keywords: "Shopify store not converting, Shopify conversion optimization, e-commerce CRO audit",
    type: "article",
    blogId: "8"
  },
  "/shopify-seo-guide": {
    title: "Shopify SEO in 2026: The Beginner's Complete Guide | Sheun Hub",
    heading: "Shopify SEO in 2026: The Beginner's Complete Guide",
    description: "Step-by-step technical and on-page Shopify SEO checklist. Learn to optimize collections, override metadata, configure rich schemas, and drive organic traffic.",
    keywords: "Shopify SEO Guide, Shopify SEO expert, Shopify SEO specialist, technical Shopify SEO",
    type: "article",
    blogId: "6"
  },
  "/shopify-settings-guide": {
    title: "10 Shopify Settings Most Store Owners Miss | Sheun Hub",
    heading: "10 Shopify Settings Most Store Owners Miss (And Why They Cost You Sales)",
    description: "Audit hidden Shopify admin settings to boost conversion rates, optimize checkout pipelines, and streamline global delivery for international brands.",
    keywords: "Shopify Settings Guide, Shopify Backend Settings, Shopify checkout audit",
    type: "article",
    blogId: "1"
  },
  "/shopify-speed-optimization": {
    title: "How to Speed Up Your Shopify Store in 2026 | Sheun Hub",
    heading: "How to Speed Up Your Shopify Store in 2026 (Step by Step)",
    description: "Step-by-step guide to Shopify speed optimization and Core Web Vitals. Eliminate script bloat, lazy-load assets, and achieve sub-1.5s mobile load times.",
    keywords: "Shopify Speed Optimization, Core Web Vitals Shopify, improve Shopify pagespeed",
    type: "article",
    blogId: "2"
  },
  "/woocommerce-to-shopify-migration": {
    title: "WooCommerce to Shopify Migration SEO Checklist 2026 | Sheun Hub",
    heading: "How to Migrate from WooCommerce to Shopify Without Losing SEO",
    description: "Migrate WooCommerce to Shopify without losing Google search rankings. Complete step-by-step SEO checklist, URL 301 mapping, and expert migration services.",
    keywords: "migrate WooCommerce to Shopify, WooCommerce to Shopify migration, Shopify migration expert",
    type: "article",
    blogId: "5"
  },
  "/best-dropshipping-apps": {
    title: "The Best Shopify Apps for Dropshipping Stores in 2026 | Sheun Hub",
    heading: "The Best Shopify Apps for Dropshipping Stores in 2026",
    description: "Discover the top Shopify dropshipping apps in 2026. Compare sourcing platforms, inventory sync tools, custom packaging solutions, and automated order fulfillment.",
    keywords: "Shopify Dropshipping Apps, best sourcing tools, dropshipping builder",
    type: "article",
    blogId: "3"
  },
  "/fashion-dropshipping-guide": {
    title: "Fashion Dropshipping Shopify Store Design & Strategy | Sheun Hub",
    heading: "How to Build a Profitable Fashion Dropshipping Store on Shopify",
    description: "Complete blueprint for building a high-converting fashion dropshipping store on Shopify. Supplier strategies, custom Liquid theme design, and social proof tactics.",
    keywords: "Fashion Dropshipping Shopify, Shopify dropshipping builder, custom clothing store",
    type: "article",
    blogId: "4"
  },
  "/leveraging-shopify-markets": {
    title: "How to Leverage Shopify Markets for International Sales | Sheun Hub",
    heading: "Leveraging Shopify Markets for International Sales",
    description: "Scale your store globally with Shopify Markets. Configure custom pricing, duties calculation, localized SEO, and multi-currency checkouts for international sales.",
    keywords: "Shopify Markets guide, international Shopify setup, Shopify multi-currency",
    type: "article",
    blogId: "7"
  }
};

const automationPages = {
  "/automation": {
    title: "B2B Systems & AI Automation Architecture | Sheun Hub",
    heading: "Autonomous Systems That Eliminate Operational Drag",
    description: "We design custom AI voice agents, GoHighLevel CRM architectures, and automated API pipelines that eliminate manual tasks and scale business operations.",
    keywords: "AI automation, AI voice agents, GoHighLevel CRM, workflow automation, n8n, Make.com, business process automation, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Autonomous Systems That Eliminate Operational Drag</h1>
        <p>By Sheun Hub Automation Division | Lead Architect: Emmanuel Adedayo (Sheun)</p>
        <p>We engineer autonomous B2B AI systems, custom GoHighLevel CRM architectures, sub-600ms AI voice agents, and self-hosted n8n workflow middleware to eliminate repetitive manual tasks and accelerate revenue operations.</p>
        <h2>Core Automation Pillars</h2>
        <ul>
          <li><strong>AI Voice & Inbound Calling Agents:</strong> Human-sounding voice agents with sub-600ms latency for 24/7 lead qualification and booking.</li>
          <li><strong>API & Workflow Middleware:</strong> Zero-data-loss pipelines built on n8n, Make.com, and custom Python/Node.js microservices.</li>
          <li><strong>GoHighLevel CRM Architecture:</strong> Sub-60s speed-to-lead nurturing, automated SMS/email sequences, and review generation.</li>
          <li><strong>E-Commerce & Data Synchronization:</strong> Real-time inventory sync, fulfillment routing, and ERP integration.</li>
        </ul>
        <nav>
          <a href="/automation/services">All Automation Services</a> | 
          <a href="/automation/solutions">Turnkey Solutions</a> | 
          <a href="/automation/industries">Industries We Serve</a> | 
          <a href="/automation/case-studies">Case Studies</a> | 
          <a href="/automation/contact">Schedule Strategy Session</a>
        </nav>
      </article>
    `
  },
  "/automation/services": {
    title: "AI Automation Services & Systems | Sheun Hub",
    heading: "Our Automation Services",
    description: "Explore our 8 specialized AI automation services: AI Workflow Automation, GoHighLevel CRM, AI Chatbots, Voice Agents, Process Automation, CRM Migrations, Email Sequences, and Custom APIs.",
    keywords: "AI automation services, AI workflows, CRM automation, AI chatbots, voice callers, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Our Automation Services</h1>
        <p>Sheun Hub builds scalable, deterministic automation systems tailored to high-velocity business operations.</p>
        <h2>8 Specialized Engineering Services</h2>
        <ul>
          <li><a href="/automation/services/ai-workflow-automation">AI Workflow Automation</a>: Autonomous pipelines powered by LLMs and webhooks.</li>
          <li><a href="/automation/services/gohighlevel-crm">GoHighLevel CRM Setup & Automation</a>: Complete snapshot ecosystems and lead routing.</li>
          <li><a href="/automation/services/ai-chatbots">AI Chatbot Development</a>: RAG-trained 24/7 customer care and lead qualification bots.</li>
          <li><a href="/automation/services/ai-voice-agents">AI Voice Agent & Calling Solutions</a>: Sub-600ms latency voice callers for inbound & outbound.</li>
          <li><a href="/automation/services/business-process-automation">Business Process Automation (BPA)</a>: Frictionless cross-department workflows and approvals.</li>
          <li><a href="/automation/services/crm-integration">CRM Integration & Migration</a>: Zero-loss customer database migrations and two-way sync.</li>
          <li><a href="/automation/services/email-marketing-automation">Email & Marketing Automation</a>: Behavior-triggered flows and deliverability warming.</li>
          <li><a href="/automation/services/custom-api-n8n-zapier">Custom API & Middleware Engineering</a>: Self-hosted n8n servers and serverless microservices.</li>
        </ul>
      </article>
    `
  },
  "/automation/solutions": {
    title: "Turnkey AI Automation Solutions | Sheun Hub",
    heading: "AI & Automation Solutions",
    description: "Pre-architected AI workflow solutions engineered for instant deployment across sales, customer care, operations, and data infrastructure.",
    keywords: "turnkey automation solutions, speed to lead, automated customer service, CRM migration, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Turnkey AI & Automation Solutions</h1>
        <p>Pre-engineered systems deployed rapidly to eliminate operational bottlenecks and drive immediate ROI.</p>
        <ul>
          <li><strong>Speed-to-Lead Engine:</strong> Sub-30s prospect engagement across SMS, voice, and email.</li>
          <li><strong>24/7 Omnichannel Customer Bot:</strong> Resolve 70% of support queries automatically.</li>
          <li><strong>Inbound AI Phone Dispatcher:</strong> Zero missed calls with sub-600ms latency response.</li>
          <li><strong>Document Parsing & Contract Auto-Generation:</strong> Automated PDF extraction into CRM.</li>
          <li><strong>Zero-Downtime CRM Migration:</strong> 100% data preservation and de-duplication.</li>
          <li><strong>Self-Hosted n8n Middleware:</strong> Save 90% on Zapier task overage fees.</li>
        </ul>
      </article>
    `
  },
  "/automation/industries": {
    title: "Industry-Specific AI Automation Solutions | Sheun Hub",
    heading: "Industries We Serve with Custom AI Automation",
    description: "Tailored AI workflow blueprints for Healthcare, Real Estate, Legal, Marketing Agencies, E-commerce, Finance, Construction, and Hospitality.",
    keywords: "healthcare automation, real estate AI, legal automation, agency workflow automation, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Industries We Serve</h1>
        <p>Tailored AI automation architectures mapped to vertical-specific compliance and software standards.</p>
        <ul>
          <li><strong>Healthcare & Clinics:</strong> 24/7 patient booking, cancellation backfilling, and intake routing.</li>
          <li><strong>Real Estate & Property:</strong> Sub-30s buyer screening, tour scheduling, and tenant maintenance dispatch.</li>
          <li><strong>Legal & Professional Services:</strong> Automated client intake, retainer generation, and document parsing.</li>
          <li><strong>Marketing Agencies:</strong> Snapshot deployments, multi-subaccount reporting, and onboarding automation.</li>
          <li><strong>E-Commerce & DTC:</strong> Multi-channel inventory reconciliation, supplier alerts, and review collection.</li>
          <li><strong>Financial Services:</strong> Automated KYC verification, transaction categorization, and invoice reconciliation.</li>
        </ul>
      </article>
    `
  },
  "/automation/case-studies": {
    title: "Automation Case Studies & Verified Results | Sheun Hub",
    heading: "Case Studies & Verified Results",
    description: "Explore real case studies showing how AI workflow automation, GoHighLevel setups, and AI voice agents drove measurable revenue and time savings.",
    keywords: "automation case studies, AI workflow results, GoHighLevel case study, Sheun Hub results",
    type: "website",
    contentHtml: `
      <article>
        <h1>Case Studies & Verified Results</h1>
        <p>Proven operational outcomes delivered for growing businesses worldwide by Sheun Hub.</p>
        <ul>
          <li><strong>Dental Practice Group:</strong> AI Voice Receptionist recovered $42,000/mo in missed after-hours bookings with sub-600ms response speed.</li>
          <li><strong>B2B SaaS Growth Agency:</strong> Automated onboarding workflow reduced new client kickoff time from 3 days to 45 seconds.</li>
          <li><strong>E-Commerce Multi-Brand Retailer:</strong> Multi-channel inventory synchronization reduced out-of-stock cancellations by 94%.</li>
        </ul>
      </article>
    `
  },
  "/automation/about": {
    title: "About Automation Systems & Engineering | Sheun Hub",
    heading: "Automate Smarter. Scale Faster.",
    description: "Learn about the Sheun Hub Automation Division, our engineering standards, and how we build deterministic AI and automation systems for scaling enterprises.",
    keywords: "about Sheun Hub automation, automation engineering team, Emmanuel Adedayo, Sheun",
    type: "website",
    contentHtml: `
      <article>
        <h1>About Sheun Hub Automation Division</h1>
        <p>Led by Emmanuel Adedayo (Sheun), we are a boutique engineering team designing deterministic automation systems that eliminate operational drag.</p>
        <p>Our core engineering principles prioritize sub-600ms voice latency, SOC2-compliant API data isolation, zero model retraining on client assets, and high-velocity business scaling without linear payroll growth.</p>
      </article>
    `
  },
  "/automation/faq": {
    title: "Automation Frequently Asked Questions | Sheun Hub",
    heading: "Frequently Asked Questions About AI Automation",
    description: "Answers to common questions regarding AI workflow automation, GoHighLevel CRM setup, AI chatbots, voice agents, data security, and implementation timelines.",
    keywords: "AI automation FAQ, GoHighLevel questions, voice agent FAQ, data security automation, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Frequently Asked Questions About AI Automation</h1>
        <dl>
          <dt>What is the difference between AI Automation and standard Zapier workflows?</dt>
          <dd>Standard Zapier uses static If-This-Then-That rules. AI Automation embeds LLMs that understand unstructured documents, summarize context, make intelligent decisions, and execute multi-step logic.</dd>
          <dt>How secure is our company data when using AI models?</dt>
          <dd>We use enterprise SOC2-compliant endpoints where your data is never used to retrain public AI models. All API keys and secrets are securely vault-encrypted.</dd>
          <dt>How fast can an automation project be deployed?</dt>
          <dd>Standard systems are mapped, built, stress-tested, and deployed in production within 7 to 14 business days.</dd>
        </dl>
      </article>
    `
  },
  "/automation/contact": {
    title: "Book AI Automation Consultation | Sheun Hub",
    heading: "Schedule Your Free AI & Automation Strategy Session",
    description: "Book a free 30-minute AI & Automation Strategy Session with our engineering team to map your workflows, software stack, and projected ROI.",
    keywords: "book automation consultation, AI strategy session, hire automation engineer, Sheun Hub",
    type: "website",
    contentHtml: `
      <article>
        <h1>Schedule Your Free AI & Automation Strategy Session</h1>
        <p>Meet directly with lead automation engineer Emmanuel Adedayo (Sheun) to audit your current manual processes, review your tech stack, and architect a customized automation blueprint.</p>
        <p>Email: sheunhost@gmail.com | Worldwide remote consulting.</p>
      </article>
    `
  },
  "/automation/privacy-policy": {
    title: "Privacy Policy - Automation Division | Sheun Hub",
    heading: "Privacy Policy - Automation Division",
    description: "Sheun Hub Automation Division Privacy Policy outlining our data encryption, SOC2 API compliance, and strict commitment to client data protection.",
    keywords: "automation privacy policy, Sheun Hub privacy",
    type: "website"
  },
  "/automation/terms": {
    title: "Terms of Service - Automation Division | Sheun Hub",
    heading: "Terms of Service - Automation Division",
    description: "Sheun Hub Automation Division Terms of Service governing AI workflow development, CRM custom deployments, SLA support terms, and client intellectual property.",
    keywords: "automation terms of service, Sheun Hub terms",
    type: "website"
  },
  "/automation/thank-you": {
    title: "Consultation Request Confirmed | Sheun Hub",
    heading: "Strategy Session Confirmed",
    description: "Thank you for requesting an AI & Automation Strategy Session with Sheun Hub. Our lead engineering team is analyzing your project details.",
    keywords: "consultation confirmed, Sheun Hub automation",
    type: "website"
  }
};

const automationServices = {
  "ai-workflow-automation": {
    title: "AI Workflow Automation | Sheun Hub",
    heading: "Autonomous AI Workflows That Execute Complex Operations 24/7",
    description: "Transform manual tasks into self-executing AI workflows powered by LLMs, custom webhooks, and intelligent decision matrices.",
    keywords: "AI workflow automation, n8n, Zapier, Make.com, LLM workflow, intelligent document processing, Sheun Hub",
    badge: "Core AI Engine",
    contentHtml: `
      <article>
        <h1>Autonomous AI Workflows That Execute Complex Operations 24/7</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Eliminate repetitive human intervention. We engineer bespoke AI workflow pipelines that parse unstructured documents, make context-aware decisions, route leads, and execute actions across your entire tech stack.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>90% Reduction in Cycle Time: Sub-second operational executions.</li>
          <li>Zero Data Entry Errors: 99.9% field accuracy.</li>
          <li>24/7/365 Continuous Execution without human lag.</li>
        </ul>
      </article>
    `
  },
  "gohighlevel-crm": {
    title: "GoHighLevel CRM Setup & Automation | Sheun Hub",
    heading: "Complete GoHighLevel CRM Customization for Maximum Conversion",
    description: "Turn GoHighLevel into a high-velocity revenue engine with custom pipelines, automated lead nurturing, SMS/Email workflows, and booking calendars.",
    keywords: "GoHighLevel CRM setup, GHL automation, speed to lead, A2P 10DLC, missed call text back, Sheun Hub",
    badge: "CRM Architecture",
    contentHtml: `
      <article>
        <h1>Complete GoHighLevel CRM Customization for Maximum Conversion</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Stop losing leads in clunky, unconfigured CRM setups. We design, build, and optimize complete GoHighLevel snapshot ecosystems with automated multi-channel sequences, AI booking bots, and custom dashboard reporting.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>Sub-60s Speed-to-Lead Response across SMS, WhatsApp, and Email.</li>
          <li>Complete Software Consolidation: Save $500+/mo on redundant tools.</li>
          <li>100% Compliant A2P 10DLC Carrier Registration.</li>
        </ul>
      </article>
    `
  },
  "ai-chatbots": {
    title: "AI Chatbot Development | Sheun Hub",
    heading: "Custom AI Chatbots That Answer Questions, Qualify Leads & Book Appointments",
    description: "Deploy intelligent, custom-trained AI chatbots on your website, WhatsApp, and Slack that answer queries and qualify leads.",
    keywords: "AI chatbots, RAG chatbot, customer support AI, website bot, WhatsApp chatbot, Sheun Hub",
    badge: "Conversational AI",
    contentHtml: `
      <article>
        <h1>Custom AI Chatbots That Answer Questions, Qualify Leads & Book Appointments</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Move beyond useless rule-based decision tree bots. We build custom conversational AI assistants trained on your knowledge base, documentation, and product catalog that interact naturally in 50+ languages.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>70% Reduction in Tier-1 Customer Support Tickets.</li>
          <li>Retrieval-Augmented Generation (RAG) for zero hallucinations.</li>
          <li>Direct calendar booking and CRM pipeline synchronization.</li>
        </ul>
      </article>
    `
  },
  "ai-voice-agents": {
    title: "AI Voice Agent & AI Calling Solutions | Sheun Hub",
    heading: "Human-Sounding AI Voice Agents for Inbound & Outbound Phone Calls",
    description: "Deploy human-sounding AI voice callers for inbound phone support, outbound lead qualification, and appointment reminders.",
    keywords: "AI voice agents, AI calling, ElevenLabs, Vapi, Retell AI, sub-600ms latency phone bot, Sheun Hub",
    badge: "Voice Intelligence",
    contentHtml: `
      <article>
        <h1>Human-Sounding AI Voice Agents for Inbound & Outbound Phone Calls</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Experience conversational phone AI with latency under 600ms. Our AI Voice Agents answer inbound phone lines, make outbound sales follow-up calls, qualify leads, and update CRMs in real time.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>100% Inbound Call Answer Rate: Zero missed revenue opportunities.</li>
          <li>Sub-600ms Response Latency for completely natural conversations.</li>
          <li>80% Cost Reduction compared to traditional offshore call centers.</li>
        </ul>
      </article>
    `
  },
  "business-process-automation": {
    title: "Business Process Automation | Sheun Hub",
    heading: "Enterprise Business Process Automation (BPA) for Frictionless Operations",
    description: "Streamline complex operational bottlenecks, approval hierarchies, employee onboarding, and cross-departmental data flows.",
    keywords: "business process automation, BPA, enterprise operations, workflow audit, approval flows, Sheun Hub",
    badge: "Enterprise Operations",
    contentHtml: `
      <article>
        <h1>Enterprise Business Process Automation (BPA) for Frictionless Operations</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Eliminate operational drag. We map, re-architect, and automate end-to-end business operations across finance, HR, inventory, procurement, and client management.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>60% Reduction in Administrative Overhead.</li>
          <li>Standardized Operational Compliance and Audit Trails.</li>
          <li>5x Faster Invoicing and Vendor Approval Cycles.</li>
        </ul>
      </article>
    `
  },
  "crm-integration": {
    title: "CRM Integration & Migration | Sheun Hub",
    heading: "Flawless CRM Migrations & Real-Time Data Synchronization",
    description: "Unify your fragmented customer data with bi-directional CRM synchronizations and zero-downtime data migrations.",
    keywords: "CRM migration, HubSpot migration, Salesforce sync, GoHighLevel migration, zero data loss, Sheun Hub",
    badge: "Data Infrastructure",
    contentHtml: `
      <article>
        <h1>Flawless CRM Migrations & Real-Time Data Synchronization</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Connect your CRM with your entire software stack. We execute zero-loss data migrations between Salesforce, HubSpot, GoHighLevel, and Zoho, establishing real-time bi-directional data flow.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>100% Data Preservation Guarantee for deals, notes, and contacts.</li>
          <li>Automated De-duplication and Data Cleansing prior to cutover.</li>
          <li>Zero Business Downtime during staging migrations.</li>
        </ul>
      </article>
    `
  },
  "email-marketing-automation": {
    title: "Email & Marketing Automation | Sheun Hub",
    heading: "Hyper-Personalized Email & Marketing Automation That Drives Conversions",
    description: "Drive predictable recurring revenue with hyper-personalized behavior-triggered email and SMS marketing workflows.",
    keywords: "email marketing automation, Klaviyo flows, behavioral triggers, SMS marketing, cart recovery, Sheun Hub",
    badge: "Revenue Growth",
    contentHtml: `
      <article>
        <h1>Hyper-Personalized Email & Marketing Automation That Drives Conversions</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>Stop sending generic batch-and-blast email blasts. We build advanced behavioral marketing funnels that track user actions, segment buyer profiles dynamically, and send targeted SMS and email messages.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>35%+ Higher Open Rates through Technical Deliverability Warming.</li>
          <li>4x Higher Revenue per Contact compared to manual broadcasts.</li>
          <li>25% Cart and Form Recovery Rate with automated multi-touch flows.</li>
        </ul>
      </article>
    `
  },
  "custom-api-n8n-zapier": {
    title: "Custom API Integrations, Zapier, Make.com & n8n | Sheun Hub",
    heading: "Custom API & Middleware Engineering for Incompatible Software Stacks",
    description: "Bridge the gap between incompatible software with custom API webhooks, serverless microservices, and self-hosted n8n instances.",
    keywords: "custom API integration, self-hosted n8n, Make.com, Zapier developer, webhooks, microservices, Sheun Hub",
    badge: "Custom Engineering",
    contentHtml: `
      <article>
        <h1>Custom API & Middleware Engineering for Incompatible Software Stacks</h1>
        <p>By Sheun Hub Automation Division | Lead Engineer: Emmanuel Adedayo (Sheun)</p>
        <p>When native Zapier connectors fall short, we build custom API integrations, serverless webhooks, and enterprise n8n workflow engines that connect any software system securely.</p>
        <h2>Key Benefits</h2>
        <ul>
          <li>Connect Any Legacy or Custom Software with API/SQL Access.</li>
          <li>Save 90% on Monthly Integration Costs with Self-Hosted n8n.</li>
          <li>Enterprise-Scale Webhook and Payload Handling with Queue Management.</li>
        </ul>
      </article>
    `
  }
};

function generateSchemaForRoute(route, pageInfo, blogPost) {
  const canonicalUrl = `https://www.sheun.online${route === '/' ? '' : route}`;
  
  if (blogPost) {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${canonicalUrl}#article`,
      "headline": blogPost.heading,
      "name": blogPost.title,
      "description": blogPost.description,
      "image": [
        blogPost.image,
        blogPost.image.includes("?") ? `${blogPost.image}&w=1200&h=630` : `${blogPost.image}?w=1200&h=630`
      ],
      "datePublished": blogPost.datePublished,
      "dateModified": blogPost.dateModified,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl
      },
      "url": canonicalUrl,
      "author": {
        "@type": "Person",
        "name": "Emmanuel Adedayo (Sheun)",
        "jobTitle": "Founder & Lead Developer",
        "url": "https://www.sheun.online/about",
        "sameAs": [
          "https://github.com/sheunhost",
          "https://twitter.com/sheunhub",
          "https://www.linkedin.com/in/sheun-hub-26b876321"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.sheun.online/logo.png"
        }
      },
      "articleSection": blogPost.category,
      "keywords": blogPost.keywords
    };
  }

  if (route === '/' || route === '/about') {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfessionalService",
          "@id": "https://www.sheun.online/#organization",
          "name": "Sheun Hub",
          "url": "https://www.sheun.online",
          "logo": "https://www.sheun.online/logo.png",
          "image": "https://www.sheun.online/og-image.png",
          "description": "Sheun Hub helps e-commerce businesses migrate to Shopify, build professionally developed online stores, resolve technical problems, and improve store performance.",
          "areaServed": ["US", "GB", "CA", "AU", "EU"],
          "founder": {
            "@type": "Person",
            "name": "Emmanuel Adedayo",
            "jobTitle": "Shopify Developer & E-Commerce Specialist",
            "url": "https://www.sheun.online/about",
            "sameAs": [
              "https://www.linkedin.com/in/sheun-hub-26b876321",
              "https://www.upwork.com/freelancers/~017eb19011cd354946"
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://www.sheun.online/#website",
          "url": "https://www.sheun.online",
          "name": "Sheun Hub",
          "publisher": {
            "@id": "https://www.sheun.online/#organization"
          }
        }
      ]
    };
  }

  if (route === '/blog/prepare-ecommerce-store-for-2027') {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      "headline": pageInfo.heading,
      "name": pageInfo.title,
      "description": pageInfo.description,
      "image": "https://www.sheun.online/og-image.png",
      "datePublished": "2026-11-15T08:00:00Z",
      "dateModified": "2026-12-04T08:00:00Z",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": canonicalUrl
      },
      "author": {
        "@type": "Person",
        "name": "Emmanuel Adedayo",
        "url": "https://www.sheun.online/about"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.sheun.online/logo.png"
        }
      }
    };
  }

  if (categoryOverviewPages[route]) {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${canonicalUrl}#collection`,
      "url": canonicalUrl,
      "name": pageInfo.title,
      "description": pageInfo.description,
      "isPartOf": {
        "@type": "WebSite",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sheun.online" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.sheun.online/services" },
          { "@type": "ListItem", "position": 3, "name": pageInfo.heading, "item": canonicalUrl }
        ]
      }
    };
  }

  if (route.startsWith('/shopify-migration/') || route.startsWith('/services/')) {
    const parentName = pageInfo.categoryName || "Shopify Services";
    const parentUrl = `https://www.sheun.online${pageInfo.categoryPath || '/services'}`;
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      "name": pageInfo.heading || pageInfo.title,
      "serviceType": pageInfo.heading || pageInfo.title,
      "description": pageInfo.description,
      "url": canonicalUrl,
      "areaServed": ["US", "GB", "CA", "AU", "EU"],
      "provider": {
        "@type": "ProfessionalService",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sheun.online" },
          { "@type": "ListItem", "position": 2, "name": parentName, "item": parentUrl },
          { "@type": "ListItem", "position": 3, "name": pageInfo.heading || pageInfo.title, "item": canonicalUrl }
        ]
      }
    };
  }

  if (route === '/automation') {
    return {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": "https://www.sheun.online/automation#service",
      "name": "Sheun Hub Automation Division",
      "parentOrganization": {
        "@type": "ProfessionalService",
        "@id": "https://www.sheun.online/#organization",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      },
      "url": "https://www.sheun.online/automation",
      "logo": "https://www.sheun.online/logo.png",
      "image": "https://www.sheun.online/og-image.png",
      "description": "Custom AI voice agents, GoHighLevel CRM architectures, and automated API pipelines that eliminate manual tasks and scale business operations.",
      "founder": {
        "@type": "Person",
        "name": "Emmanuel Adedayo (Sheun)",
        "jobTitle": "Founder & Lead Developer",
        "url": "https://www.sheun.online/about",
        "sameAs": [
          "https://github.com/sheunhost",
          "https://twitter.com/sheunhub",
          "https://www.linkedin.com/in/sheun-hub-26b876321"
        ]
      },
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "GB"
      }
    };
  }

  if (route.startsWith('/automation/services/')) {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      "name": pageInfo.title,
      "provider": {
        "@type": "ProfessionalService",
        "@id": "https://www.sheun.online/automation#service",
        "name": "Sheun Hub Automation Division",
        "url": "https://www.sheun.online/automation"
      },
      "description": pageInfo.description,
      "areaServed": "Worldwide",
      "serviceType": pageInfo.badge || "AI Automation",
      "url": canonicalUrl
    };
  }

  if (route.startsWith('/automation')) {
    return {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      "url": canonicalUrl,
      "name": pageInfo.title,
      "description": pageInfo.description,
      "isPartOf": {
        "@type": "WebSite",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      },
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.sheun.online"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Automation",
            "item": "https://www.sheun.online/automation"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": pageInfo.heading || pageInfo.title,
            "item": canonicalUrl
          }
        ]
      }
    };
  }

  if (route === '/christmas-2027') {
    return [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": pageInfo.title,
        "description": pageInfo.description,
        "isPartOf": {
          "@type": "WebSite",
          "name": "Sheun Hub",
          "url": "https://www.sheun.online"
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.sheun.online"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Christmas 2027 Offer",
              "item": canonicalUrl
            }
          ]
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Christmas Shopify Store Upgrade",
        "provider": {
          "@type": "ProfessionalService",
          "@id": "https://www.sheun.online/#organization",
          "name": "Sheun Hub",
          "url": "https://www.sheun.online"
        },
        "areaServed": "Worldwide",
        "description": pageInfo.description,
        "offers": {
          "@type": "Offer",
          "price": "147",
          "priceCurrency": "USD",
          "url": "https://www.sheun.online/christmas-2027#claim-offer"
        }
      }
    ];
  }

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    "url": canonicalUrl,
    "name": pageInfo.title,
    "description": pageInfo.description,
    "isPartOf": {
      "@type": "WebSite",
      "name": "Sheun Hub",
      "url": "https://www.sheun.online"
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.sheun.online"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": pageInfo.heading || pageInfo.title,
          "item": canonicalUrl
        }
      ]
    }
  };
}

function buildPrerenderedHtml(baseHtmlTemplate, route, pageInfo, blogPost) {
  const canonicalUrl = `https://www.sheun.online${route === '/' ? '' : route}`;
  const title = pageInfo.title;
  const description = pageInfo.description;
  const keywords = pageInfo.keywords || "Shopify Developer, Shopify Migration, Sheun Hub";
  const type = blogPost ? "article" : (pageInfo.type || "website");
  const ogImage = blogPost ? blogPost.image : (pageInfo.image || "https://www.sheun.online/og-image.png");
  const schema = generateSchemaForRoute(route, pageInfo, blogPost);
  const jsonLdString = JSON.stringify(schema, null, 2);

  // Replace title & existing head tags
  let html = baseHtmlTemplate;

  // Replace Title (function replacer prevents '$' in titles like '$147' from acting as regex backreference)
  html = html.replace(/<title>.*?<\/title>/gi, () => `<title>${title}</title>`);

  // Build complete meta block to inject into <head>
  const metaTags = `
    <!-- Primary Meta Tags -->
    <meta name="title" content="${title}" />
    <meta name="description" content="${description}" />
    <meta name="keywords" content="${keywords}" />
    <meta name="author" content="Emmanuel Adedayo (Sheun)" />
    <link rel="canonical" href="${canonicalUrl}" />

    <!-- Open Graph / Facebook / LinkedIn -->
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Sheun Hub" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${title}" />
    ${blogPost ? `<meta property="article:published_time" content="${blogPost.datePublished}" />
    <meta property="article:modified_time" content="${blogPost.dateModified}" />
    <meta property="article:author" content="Emmanuel Adedayo (Sheun)" />
    <meta property="article:section" content="${blogPost.category}" />` : ''}

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@sheunhub" />
    <meta name="twitter:creator" content="@sheunhub" />
    <meta name="twitter:url" content="${canonicalUrl}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="${title}" />

    <!-- Structured Data (JSON-LD) -->
    <script type="application/ld+json">
${jsonLdString}
    </script>
  `;

  // Inject metaTags before </head>
  // Clean up any default placeholders in template first
  html = html.replace(/<meta name="description".*?\/>/gi, '');
  html = html.replace(/<meta property="og:.*?\/>/gi, '');
  html = html.replace(/<meta name="twitter:.*?\/>/gi, '');
  html = html.replace(/<link rel="canonical".*?\/>/gi, '');

  html = html.replace('</head>', () => `${metaTags}\n  </head>`);

  // Remove hero-mockup and logo image preloads for non-home routes to free up bandwidth
  if (route !== '/') {
    html = html.replace(/<link rel="preload" href="\/hero-mockup\.webp"[^>]*>\s*/gi, '');
    html = html.replace(/<link rel="preload" href="\/logo\.webp"[^>]*>\s*/gi, '');
  }

  // Body content fallback for non-JS crawlers
  const bodyContent = blogPost ? blogPost.contentHtml : (pageInfo.contentHtml || `
    <section>
      <h1>${pageInfo.heading || pageInfo.title}</h1>
      <p>${pageInfo.description}</p>
      <nav>
        <a href="/">Home</a> | 
        <a href="/about">About</a> | 
        <a href="/services">Services</a> | 
        <a href="/portfolio">Portfolio</a> | 
        <a href="/blog">Blog</a> | 
        <a href="/contact">Contact</a> | 
        <a href="/automation">Automation</a>
      </nav>
    </section>
  `);


  // Prerendered React HTML inside #root generated via react-dom/server
  let prerenderedRootHtml = '';
  if (renderPage) {
    try {
      const res = renderPage(route);
      prerenderedRootHtml = res.html || '';
    } catch (e) {
      console.warn(`renderPage failed for route ${route}:`, e.message);
    }
  }

  // Inject prerendered root for React and place route-specific semantic HTML inside noscript for crawlers
  // Use function replacer so any '$' in HTML (e.g. $250, $197) is NOT treated as a regex backreference
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>(\s*<!--[\s\S]*?-->)?(\s*<noscript>[\s\S]*?<\/noscript>)?/i,
    () => `<div id="root">${prerenderedRootHtml}</div>\n    <noscript>\n${bodyContent}\n    </noscript>`
  );

  return html;
}

async function runPrerender() {
  console.log('Starting build-time static HTML & metadata prerendering...');
  const templatePath = path.join(distPath, 'index.html');
  
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found. Make sure vite build ran first!');
    process.exit(1);
  }

  const baseHtmlTemplate = fs.readFileSync(templatePath, 'utf8');

  // Build list of all targets
  const allTargets = [];

  // 1. Main Pages
  for (const [route, pageInfo] of Object.entries(mainPages)) {
    const blogPost = pageInfo.blogId ? blogPosts[pageInfo.blogId] : undefined;
    allTargets.push({ route, pageInfo, blogPost });
  }

  // 2. Category Overview Pages
  for (const [route, pageInfo] of Object.entries(categoryOverviewPages)) {
    allTargets.push({ route, pageInfo, blogPost: undefined });
  }

  // 3. Platform Migration Pages
  for (const [route, pageInfo] of Object.entries(migrationPages)) {
    allTargets.push({ route, pageInfo, blogPost: undefined });
  }

  // 4. Individual Service Pages
  for (const [serviceKey, serviceInfo] of Object.entries(servicePages)) {
    allTargets.push({
      route: `/services/${serviceKey}`,
      pageInfo: serviceInfo,
      blogPost: undefined
    });
  }

  // 3. Automation Pages
  for (const [route, pageInfo] of Object.entries(automationPages)) {
    allTargets.push({
      route,
      pageInfo,
      blogPost: undefined
    });
  }

  // 4. Automation Services (/automation/services/ai-workflow-automation, etc.)
  for (const [serviceKey, serviceInfo] of Object.entries(automationServices)) {
    allTargets.push({
      route: `/automation/services/${serviceKey}`,
      pageInfo: serviceInfo,
      blogPost: undefined
    });
  }

  // 5. Blog Numeric URLs (/blog/1 to /blog/8)
  for (const [id, post] of Object.entries(blogPosts)) {
    allTargets.push({
      route: `/blog/${id}`,
      pageInfo: {
        title: post.title,
        heading: post.heading,
        description: post.description,
        keywords: post.keywords,
        type: "article"
      },
      blogPost: post
    });
  }

  // 6. Blog Slug URLs (/blog/shopify-speed-optimization, etc.)
  for (const [id, post] of Object.entries(blogPosts)) {
    allTargets.push({
      route: `/blog/${post.slug}`,
      pageInfo: {
        title: post.title,
        heading: post.heading,
        description: post.description,
        keywords: post.keywords,
        type: "article"
      },
      blogPost: post
    });
  }

  console.log(`Processing ${allTargets.length} static routes...`);

  let count = 0;
  for (const target of allTargets) {
    const { route, pageInfo, blogPost } = target;
    const prerenderedHtml = buildPrerenderedHtml(baseHtmlTemplate, route, pageInfo, blogPost);

    if (route === '/') {
      fs.writeFileSync(path.join(distPath, 'index.html'), prerenderedHtml);
    } else {
      const routeDir = path.join(distPath, route.startsWith('/') ? route.slice(1) : route);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), prerenderedHtml);
    }
    count++;
  }

  console.log(`Successfully generated ${count} route-specific static HTML files with dedicated Open Graph, Twitter cards, canonicals, and Schema.org metadata!`);
}

runPrerender().catch(err => {
  console.error('Prerender error:', err);
  process.exit(1);
});
