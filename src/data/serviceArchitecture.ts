export type ServiceCategoryId =
  | "migration"
  | "development"
  | "maintenance"
  | "optimization"
  | "marketing";

export type ServiceVisualType =
  | "migration-overview"
  | "migration-woocommerce"
  | "migration-wix"
  | "migration-wordpress"
  | "migration-squarespace"
  | "migration-etsy"
  | "dev-setup"
  | "dev-dropshipping"
  | "dev-liquid"
  | "dev-plus"
  | "dev-apps"
  | "maint-bug"
  | "maint-theme"
  | "maint-conflicts"
  | "maint-support"
  | "opt-seo"
  | "opt-speed"
  | "opt-cro"
  | "mkt-email"
  | "mkt-ads"
  | "mkt-influencer";

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceBenefit {
  title: string;
  description?: string;
  detail?: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface RelatedLink {
  title: string;
  path: string;
  description: string;
  badge?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  path: string;
  categoryId: ServiceCategoryId;
  categoryName: string;
  categoryPath: string;
  isMigration: boolean;
  platformName?: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string;
  title: string;
  h1: string;
  subtitle: string;
  primaryCta: string;
  problemHeadline: string;
  problemSummary: string;
  problemPoints: string[];
  solutionHeadline: string;
  solutionSummary: string;
  includedSummary: string[];
  deliverables: ServiceDeliverable[];
  benefits: ServiceBenefit[];
  process: ServiceProcessStep[];
  visualType: ServiceVisualType;
  visualCaption: string;
  portfolioPreview?: {
    title: string;
    subtitle: string;
    image: string;
    link: string;
  };
  limitationsNote?: string;
  faqs: ServiceFAQ[];
  relatedServices: RelatedLink[];
}

export interface CategoryOverviewData {
  id: ServiceCategoryId;
  name: string;
  shortName: string;
  path: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string;
  badge: string;
  h1: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  overviewParagraphs: string[];
  whoIsThisFor: string[];
  keyFocusAreas: { title: string; description: string }[];
  processSteps: ServiceProcessStep[];
  whySheunHub: { title: string; description: string }[];
  faqs: ServiceFAQ[];
  serviceIds: string[];
  visualType: ServiceVisualType;
}

export const serviceCategories: Record<ServiceCategoryId, CategoryOverviewData> = {
  migration: {
    id: "migration",
    name: "Shopify Migration",
    shortName: "Migration",
    path: "/shopify-migration",
    seoTitle: "Shopify Migration Services | Zero-Stress Replatforming | Sheun Hub",
    metaDescription:
      "Move your store from WooCommerce, Wix, WordPress, Squarespace, or Etsy to Shopify. Structured data migration, 301 redirect planning, and launch QA by Sheun Hub.",
    keywords:
      "Shopify migration service, migrate online store to Shopify, WooCommerce to Shopify, Wix to Shopify, WordPress to Shopify, Squarespace to Shopify, Etsy to Shopify, Sheun Hub",
    badge: "Primary Specialization",
    h1: "Move Your Online Store to Shopify Without Compromising Your Business.",
    subtitle:
      "Professional Shopify migrations for established e-commerce businesses. Move your products, store content, customer information, and supported business data with a structured migration process designed to protect your SEO foundations and minimize disruption.",
    primaryCta: "Request a Migration Quote",
    secondaryCta: "Explore Migration Services",
    overviewParagraphs: [
      "Replatforming an active e-commerce business requires careful engineering rather than automated one-click scripts. Unstructured imports frequently break product variants, strip meta descriptions, leave internal links broken, or alter category URLs without proper redirects.",
      "Sheun Hub executes structured Shopify migrations for merchants in the US, UK, Canada, Australia, and Europe moving away from legacy plugins, restrictive templates, or marketplace fees."
    ],
    whoIsThisFor: [
      "Established WooCommerce merchants tired of plugin conflicts and server maintenance.",
      "Businesses scaling out of Wix or Squarespace storefront limitations.",
      "WordPress content brands ready to unify editorial publishing and reliable Shopify checkout.",
      "Etsy marketplace sellers transitioning to an owned direct-to-consumer brand."
    ],
    keyFocusAreas: [
      {
        title: "Structured Data Mapping",
        description:
          "Products, SKUs, variant combinations, inventory counts, collections, customer records, and supported order histories mapped carefully into Shopify."
      },
      {
        title: "Search Visibility Protection",
        description:
          "Comprehensive URL inventory audits, 1-to-1 301 redirect planning, metadata transfer, and Search Console verification."
      },
      {
        title: "Modern Shopify Storefront",
        description:
          "Design replication or clean Online Store 2.0 theme architecture with responsive navigation, payments, shipping, and tax setup."
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "Store Assessment and Migration Planning",
        description:
          "Audit your source platform export structure, URL patterns, custom fields, third-party apps, and SEO footprint before touching any live data."
      },
      {
        step: "02",
        title: "Data Collection and Mapping",
        description:
          "Extract supported products, variants, images, collections, customer lists, orders, pages, and blog content into clean Shopify-compatible schemas."
      },
      {
        step: "03",
        title: "Shopify Store Setup and Design Implementation",
        description:
          "Configure your Shopify Online Store 2.0 theme, brand styling, navigation menus, shipping zones, taxes, and payment gateways."
      },
      {
        step: "04",
        title: "Data Migration, SEO Configuration, and Testing",
        description:
          "Import cleansed datasets, apply 301 redirects, transfer SEO titles and meta descriptions, verify internal links, and test checkout across devices."
      },
      {
        step: "05",
        title: "Launch Assistance and Post-Migration Checks",
        description:
          "Coordinate DNS cutover, verify SSL, submit your updated Shopify XML sitemap in Google Search Console, and review live crawl behavior."
      }
    ],
    whySheunHub: [
      {
        title: "Structured Migration Planning",
        description: "Every field, SKU, and URL path is documented before import so nothing is left to guesswork."
      },
      {
        title: "Attention to SEO",
        description: "301 redirects, canonicals, heading hierarchy, and metadata are treated as core launch requirements."
      },
      {
        title: "Careful Handling of Business Data",
        description: "Clean CSV and API formatting prevents duplicate SKUs, broken variant swatches, or mismatched customer addresses."
      },
      {
        title: "Store Design and Functionality",
        description: "Your storefront launches responsive, clear, and ready for international shoppers on desktop and mobile."
      },
      {
        title: "Testing Before Launch",
        description: "Cart, shipping calculations, redirects, and mobile navigation are checked thoroughly in staging prior to cutover."
      },
      {
        title: "Clear Communication & Post-Migration Assistance",
        description: "Direct developer communication from discovery through launch verification and Search Console checks."
      }
    ],
    faqs: [
      {
        q: "Can all business data always be transferred identically from my old platform?",
        a: "Supported data depends on source platform access, available export formats, data structure, and platform security rules. For example, customer passwords cannot be exported cleanly across platforms, so customers activate accounts on Shopify via a simple email invite. Historical orders and reviews also vary by source platform."
      },
      {
        q: "Will my search rankings change after migrating to Shopify?",
        a: "While no developer can guarantee that search rankings will never fluctuate during a platform change, our structured 301 redirect mapping, metadata preservation, internal link checks, and Search Console verification are designed to reduce unnecessary SEO disruption and protect key search signals."
      },
      {
        q: "Will my live store go offline during the migration?",
        a: "We build and populate your new Shopify store in a private staging environment while your existing store stays live. Domain cutover is scheduled carefully once testing is complete."
      },
      {
        q: "Can you improve my store design during the migration?",
        a: "Yes. You can either retain a faithful layout match or pair your migration with our Shopify Store Setup or Custom Liquid Development services to modernize your storefront UX."
      }
    ],
    serviceIds: [
      "woocommerce-to-shopify",
      "wix-to-shopify",
      "wordpress-to-shopify",
      "squarespace-to-shopify",
      "etsy-to-shopify"
    ],
    visualType: "migration-overview"
  },

  development: {
    id: "development",
    name: "Shopify Store Development",
    shortName: "Development",
    path: "/shopify-development",
    seoTitle: "Shopify Store Development Services | Custom Builds & Liquid | Sheun Hub",
    metaDescription:
      "Professional Shopify store development by Sheun Hub. Store setup, dropshipping builds, custom Liquid theme sections, Shopify Plus customization, and app integrations.",
    keywords:
      "Shopify store development, Shopify store setup, custom Shopify Liquid developer, Shopify Plus development, Shopify app integration, Sheun Hub",
    badge: "Storefront Engineering",
    h1: "Shopify Store Development Built for Clarity, Speed, and Reliability.",
    subtitle:
      "Whether launching a new storefront, building custom Online Store 2.0 Liquid features, or configuring Shopify Plus and third-party apps, Sheun Hub builds practical, scalable Shopify stores tailored to international commerce.",
    primaryCta: "Discuss Your Shopify Project",
    secondaryCta: "Explore Development Services",
    overviewParagraphs: [
      "A well-built Shopify store gives customers confidence to complete their purchase while remaining straightforward for your team to manage day to day. Relying on bloated page builders or unverified snippets often creates slow product pages and fragile layouts.",
      "Sheun Hub focuses on clean Online Store 2.0 Liquid architecture, intuitive merchandising structure, accurate shipping and tax setup, and cleanly integrated e-commerce applications."
    ],
    whoIsThisFor: [
      "New retail brands needing a complete, launch-ready Shopify storefront.",
      "Established stores outgrowing standard theme settings and requiring custom Liquid sections.",
      "Dropshipping entrepreneurs moving away from generic templates toward brand-focused storefronts.",
      "High-volume Shopify Plus merchants implementing supported Checkout Extensibility and B2B setups."
    ],
    keyFocusAreas: [
      {
        title: "Clean Online Store 2.0 Architecture",
        description: "Modular sections and metafields you can manage cleanly inside the native Shopify Theme Editor."
      },
      {
        title: "Merchandising & International Readiness",
        description: "Structured collections, variants, multi-currency settings, payment gateways, and shipping rules."
      },
      {
        title: "Maintainable Custom Code & App Compatibility",
        description: "Lean Liquid, HTML, CSS, and vanilla JavaScript engineered to avoid unnecessary bloat or theme conflicts."
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "Requirements & Storefront Planning",
        description: "Define your catalog hierarchy, international markets, shipping rules, and required store features."
      },
      {
        step: "02",
        title: "Theme Foundation & Information Architecture",
        description: "Select or configure the right theme foundation, typography, color system, and collection navigation."
      },
      {
        step: "03",
        title: "Storefront Build & Custom Development",
        description: "Implement product layouts, custom Liquid sections, essential policy pages, payments, and app integrations."
      },
      {
        step: "04",
        title: "Cross-Device Quality Assurance",
        description: "Inspect product pages, cart drawers, responsive layouts, and checkout paths across mobile, tablet, and desktop."
      },
      {
        step: "05",
        title: "Launch & Store Walkthrough",
        description: "Deploy safely to your primary domain with practical guidance on managing collections, orders, and sections."
      }
    ],
    whySheunHub: [
      {
        title: "Commercial E-Commerce Focus",
        description: "Layouts are organized around product clarity, trust signals, and straightforward checkout paths."
      },
      {
        title: "Upgrade-Minded Liquid Code",
        description: "Custom sections follow native Shopify Online Store 2.0 JSON template patterns."
      },
      {
        title: "Transparent Scope & Quotations",
        description: "Clear deliverables and project milestones quoted upfront in USD or local currency context."
      }
    ],
    faqs: [
      {
        q: "Can you customize an existing Shopify theme instead of starting from scratch?",
        a: "Yes. Through our Custom Shopify Liquid Development service, we add new sections, improve templates, and extend your current theme cleanly in a duplicate backup before publishing."
      },
      {
        q: "Do you build stores for merchants outside your local time zone?",
        a: "Yes. Sheun Hub works remotely with international businesses across the United States, United Kingdom, Canada, Australia, and Europe with clear written specifications and scheduled calls."
      },
      {
        q: "Do you avoid heavy third-party page builders?",
        a: "Where native Online Store 2.0 sections can achieve your layout goals cleanly, we favor native Liquid because it reduces script overhead and simplifies long-term maintenance."
      }
    ],
    serviceIds: ["setup", "dropshipping", "custom", "plus", "apps"],
    visualType: "dev-liquid"
  },

  maintenance: {
    id: "maintenance",
    name: "Shopify Maintenance & Technical Support",
    shortName: "Maintenance",
    path: "/shopify-maintenance",
    seoTitle: "Shopify Maintenance & Technical Support | Bug Fixing | Sheun Hub",
    metaDescription:
      "Reliable Shopify bug fixing, theme and layout troubleshooting, app conflict resolution, and ongoing technical store support by Sheun Hub.",
    keywords:
      "Shopify maintenance, Shopify bug fixing, Shopify theme troubleshooting, Shopify app conflict resolution, Shopify technical support, Sheun Hub",
    badge: "Technical Store Reliability",
    h1: "Shopify Maintenance & Technical Support That Keeps Your Store Reliable.",
    subtitle:
      "Broken mobile layouts, Liquid template errors, and conflicting app scripts interrupt shopping journeys and waste advertising spend. Sheun Hub investigates technical issues thoroughly and implements clean, tested fixes.",
    primaryCta: "Get Technical Support",
    secondaryCta: "View Support Services",
    overviewParagraphs: [
      "Shopify stores evolve continuously through theme updates, marketing pixel installations, third-party apps, and seasonal merchandising edits. Over time, leftover code snippets and CSS overrides can cause broken buttons, misaligned product grids, or sluggish mobile interactions.",
      "Sheun Hub provides structured diagnostic investigation and clean resolution on duplicate staging themes before any update reaches your live customers."
    ],
    whoIsThisFor: [
      "Merchants seeing broken layouts, overlapping elements, or Liquid errors on product or collection pages.",
      "Store teams dealing with unexpected cart drawer glitches after installing or uninstalling an app.",
      "Businesses needing a dependable technical partner for periodic theme updates and store maintenance."
    ],
    keyFocusAreas: [
      {
        title: "Root-Cause Technical Diagnosis",
        description: "Inspecting browser console errors, Liquid output, stylesheet cascades, and app embed conflicts."
      },
      {
        title: "Safe Duplicate-Theme Workflow",
        description: "All repairs are built and tested on a duplicated unpublished theme before publishing live."
      },
      {
        title: "Leftover Script & Code Hygiene",
        description: "Removing orphaned snippets from uninstalled apps so your theme remains understandable and stable."
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "Issue Review & Access Request",
        description: "Share the problem details and grant scoped Shopify Collaborator access to Themes and relevant Apps."
      },
      {
        step: "02",
        title: "Root-Cause Investigation",
        description: "Reproduce the bug across mobile and desktop viewports and trace the conflicting Liquid, CSS, or script."
      },
      {
        step: "03",
        title: "Clear Solution Proposal & Quote",
        description: "Receive a straightforward explanation of what caused the issue and the scope required to resolve it."
      },
      {
        step: "04",
        title: "Staged Implementation & QA",
        description: "Apply and verify the fix inside an unpublished theme duplicate across major screen sizes and browsers."
      },
      {
        step: "05",
        title: "Controlled Live Deployment",
        description: "Publish the verified update cleanly and confirm normal storefront behavior post-deployment."
      }
    ],
    whySheunHub: [
      {
        title: "Honest Diagnostics",
        description: "We explain whether an issue belongs to your theme code, a third-party app script, or Shopify checkout constraints."
      },
      {
        title: "No Quick Hacks",
        description: "Fixes address underlying markup or JavaScript conflicts rather than stacking fragile CSS overrides."
      },
      {
        title: "Flexible Single Fixes or Ongoing Care",
        description: "Engage Sheun Hub for a targeted repair or structured ongoing maintenance where available."
      }
    ],
    faqs: [
      {
        q: "How do I share store access safely for troubleshooting?",
        a: "Through a Shopify Partner Collaborator request with permissions scoped strictly to Themes and required settings. You never share your primary account password."
      },
      {
        q: "Can you fix bugs inside a third-party app's private server?",
        a: "While we cannot edit a third-party app's proprietary backend servers, we resolve how app widgets and scripts interact with your Shopify theme, or help coordinate with the app developer."
      },
      {
        q: "Do you test fixes before changing our live storefront?",
        a: "Yes. Working inside a duplicated backup theme protects live shopper sessions while fixes are tested."
      }
    ],
    serviceIds: ["bug", "theme-troubleshooting", "app-conflicts", "technical-support"],
    visualType: "maint-bug"
  },

  optimization: {
    id: "optimization",
    name: "Shopify Growth & Optimization",
    shortName: "Optimization",
    path: "/shopify-optimization",
    seoTitle: "Shopify SEO, Speed & Conversion Optimization | Sheun Hub",
    metaDescription:
      "Improve store discoverability, page performance, and user experience with technical Shopify SEO, speed optimization, and evidence-based CRO by Sheun Hub.",
    keywords:
      "Shopify SEO optimization, Shopify speed optimization, Shopify conversion rate optimization, Core Web Vitals Shopify, Sheun Hub",
    badge: "Performance & Search Visibility",
    h1: "Shopify Growth & Optimization Focused on Measurable Store Fundamentals.",
    subtitle:
      "Help your existing Shopify store become easier for search engines to understand, faster for mobile shoppers to browse, and clearer for visitors ready to purchase.",
    primaryCta: "Request a Store Assessment",
    secondaryCta: "Explore Optimization Services",
    overviewParagraphs: [
      "Acquiring traffic becomes unsustainable when product pages load slowly, collection architecture misses search intent, or mobile navigation creates friction before checkout.",
      "Sheun Hub combines technical Liquid engineering with practical SEO, performance hygiene, and usability analysis so improvements are implemented directly inside your theme rather than sitting unread in a slide deck."
    ],
    whoIsThisFor: [
      "Merchants whose collection and product pages struggle with indexing, duplicate URLs, or weak metadata.",
      "Stores seeing slow mobile load times due to unoptimized images and accumulated app scripts.",
      "Brands generating steady traffic that want clearer product presentation and smoother cart paths."
    ],
    keyFocusAreas: [
      {
        title: "Technical & On-Page Shopify SEO",
        description: "Metadata clarity, heading hierarchy, canonical discipline, structured data, image alt text, and Search Console checks."
      },
      {
        title: "Storefront Speed & Asset Discipline",
        description: "Image compression, responsive sizing, script evaluation, dead-code removal, and Core Web Vitals improvements."
      },
      {
        title: "Evidence-Based Conversion Improvements",
        description: "Reviewing product page clarity, navigation, trust cues, and mobile checkout journeys without guesswork."
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "Technical & UX Baseline Assessment",
        description: "Review Search Console signals, Lighthouse diagnostics, theme assets, and key customer journeys."
      },
      {
        step: "02",
        title: "Priority Bottleneck Roadmap",
        description: "Identify the highest-impact technical, speed, and usability fixes tailored to your catalog."
      },
      {
        step: "03",
        title: "Direct Theme & Code Implementation",
        description: "Apply Liquid, metadata, schema, image, and UI updates carefully inside a staging theme."
      },
      {
        step: "04",
        title: "Verification & Before/After Documentation",
        description: "Confirm structured data validity, crawlability, mobile usability, and responsive display."
      },
      {
        step: "05",
        title: "Monitoring Guidance",
        description: "Deliver clear documentation and practical recommendations for ongoing product publishing."
      }
    ],
    whySheunHub: [
      {
        title: "Code-Level Execution",
        description: "Instead of only listing problems in a spreadsheet, we implement technical theme fixes directly."
      },
      {
        title: "Realistic Expectations",
        description: "No invented ranking promises or artificial PageSpeed hacks; we build durable technical hygiene."
      },
      {
        title: "Aligned With Storefront UX",
        description: "SEO and speed updates never compromise product photography or brand usability."
      }
    ],
    faqs: [
      {
        q: "Do you promise specific Google ranking positions or speed numbers?",
        a: "No responsible engineer promises fixed rankings or specific revenue multipliers because search algorithms, third-party pixels, and ad offers vary. We improve the verifiable technical fundamentals within your control."
      },
      {
        q: "Will speed optimization break my essential Shopify apps?",
        a: "No. Essential scripts are evaluated carefully and tested on a staging theme so cart functionality, pixels, and customer features stay intact."
      },
      {
        q: "Do you offer focused standalone sprints alongside full optimization?",
        a: "Yes. You can also explore our 48-Hour Shopify SEO Sprint and Shopify Store Audit pages for tightly scoped assessments."
      }
    ],
    serviceIds: ["seo", "speed", "cro"],
    visualType: "opt-seo"
  },

  marketing: {
    id: "marketing",
    name: "Marketing & Customer Retention",
    shortName: "Retention & Growth",
    path: "/marketing-retention",
    seoTitle: "Shopify Marketing & Customer Retention Services | Sheun Hub",
    metaDescription:
      "Complementary Shopify retention and acquisition systems including Klaviyo email and SMS flows, paid ads tracking setup, and affiliate program configuration.",
    keywords:
      "Shopify email marketing, Klaviyo setup, Shopify SMS marketing, Shopify paid ads funnels, Shopify affiliate marketing, Sheun Hub",
    badge: "Complementary Growth Systems",
    h1: "Marketing & Customer Retention Built Around Your Shopify Store.",
    subtitle:
      "Once your Shopify foundation is properly engineered, structured retention flows, accurate ad attribution, and creator referral programs help turn first-time visitors into repeat customers.",
    primaryCta: "Discuss Retention & Growth",
    secondaryCta: "Explore Retention Services",
    overviewParagraphs: [
      "While Sheun Hub's primary engineering focus is Shopify migration, storefront development, maintenance, and technical optimization, many merchants also require clean technical implementation for email retention, tracking pixels, and affiliate portals.",
      "We help configure these connected systems cleanly inside your Shopify ecosystem so tracking events stay reliable and brand messaging remains cohesive."
    ],
    whoIsThisFor: [
      "Shopify stores ready to replace inconsistent newsletters with automated welcome and cart recovery flows.",
      "Merchants needing properly configured Meta, TikTok, or Google Merchant feeds connected to clean product landing pages.",
      "Brands launching structured creator seeding and affiliate referral tracking portals."
    ],
    keyFocusAreas: [
      {
        title: "Lifecycle Email & SMS Automation",
        description: "Klaviyo or Omnisend store synchronization, welcome series, abandoned cart workflows, and post-purchase touchpoints."
      },
      {
        title: "Tracking & Campaign Alignment",
        description: "Merchant feed hygiene, pixel/CAPI setup, and landing page alignment with acquisition offers."
      },
      {
        title: "Creator & Affiliate Infrastructure",
        description: "Configuring tracking portals, referral codes, and commission rules using supported Shopify apps."
      }
    ],
    processSteps: [
      {
        step: "01",
        title: "Channel & Data Audit",
        description: "Review your current Shopify events, domain authentication, feeds, and customer touchpoints."
      },
      {
        step: "02",
        title: "Architecture & Compliance Setup",
        description: "Configure verified sending domains, tracking tags, and permission-compliant opt-in capture."
      },
      {
        step: "03",
        title: "Flow, Feed & Portal Implementation",
        description: "Build automated journeys, clean product feeds, or styled affiliate registration pages."
      },
      {
        step: "04",
        title: "Event & Trigger Verification",
        description: "Test checkout triggers, discount codes, and pixel events across sandbox test sessions."
      },
      {
        step: "05",
        title: "Handover & Reporting Guide",
        description: "Deliver clean documentation so your team can review metrics and manage ongoing campaigns."
      }
    ],
    whySheunHub: [
      {
        title: "Storefront-First Integration",
        description: "Popups, forms, and affiliate portals are styled to match your Shopify theme without hurting speed."
      },
      {
        title: "Technical Tracking Accuracy",
        description: "Focus on clean Shopify Web Pixels and event data rather than vanity metrics."
      }
    ],
    faqs: [
      {
        q: "Is Sheun Hub primarily a digital marketing agency?",
        a: "No. Sheun Hub is primarily a Shopify migration, storefront development, maintenance, and technical optimization studio. Retention and tracking services support merchants who want technical integration aligned with their storefront."
      },
      {
        q: "Do we keep full ownership of our Klaviyo, ad, or affiliate accounts?",
        a: "Yes. All setups are built directly inside your own brand accounts and Shopify store."
      }
    ],
    serviceIds: ["email-marketing", "paid-ads", "influencer-affiliate"],
    visualType: "mkt-email"
  }
};

export const individualServices: Record<string, ServiceItem> = {
  // CATEGORY 1: SHOPIFY MIGRATION (5 PLATFORM PAGES)
  "woocommerce-to-shopify": {
    id: "woocommerce-to-shopify",
    slug: "woocommerce-to-shopify",
    path: "/shopify-migration/woocommerce-to-shopify",
    categoryId: "migration",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    isMigration: true,
    platformName: "WooCommerce",
    seoTitle: "WooCommerce to Shopify Migration Service | Sheun Hub",
    metaDescription:
      "Migrate from WooCommerce to Shopify with structured product variant mapping, customer data transfer, 301 redirects, and metadata preservation by Sheun Hub.",
    keywords:
      "WooCommerce to Shopify migration, migrate WooCommerce to Shopify, WooCommerce migration expert, Shopify migration service, 301 redirects WooCommerce Shopify",
    title: "WooCommerce to Shopify Migration",
    h1: "WooCommerce to Shopify Migration Built for Growing Stores.",
    subtitle:
      "Move away from WordPress hosting maintenance, plugin conflicts, and fragile WooCommerce updates into a stable, managed Shopify storefront with your catalog and SEO structure mapped carefully.",
    primaryCta: "Request a WooCommerce Migration Quote",
    problemHeadline: "Why Merchants Leave WooCommerce",
    problemSummary:
      "Managing a growing WooCommerce store often means juggling WordPress core updates, PHP compatibility, security patches, and conflicting payment or shipping plugins. Rebuilding manually or relying on generic importers frequently scrambles variable attributes, leaves orphaned /product-category/ URLs, and introduces broken checkout experiences.",
    problemPoints: [
      "Complex variable product attributes failing to map cleanly to Shopify's option structure.",
      "Unmapped /product/ and /product-category/ URLs creating 404 crawl errors after launch.",
      "Yoast or RankMath SEO titles and meta descriptions stripped during hasty CSV imports.",
      "Slow hosting or plugin overhead limiting mobile store responsiveness."
    ],
    solutionHeadline: "Structured WooCommerce Replatforming",
    solutionSummary:
      "Sheun Hub handles the full data mapping and storefront transition from WooCommerce to Shopify. We audit your database exports, translate variable product matrices and SKUs, configure your Shopify theme, implement strict 1-to-1 301 redirect rules, and verify Search Console indexing post-launch.",
    includedSummary: [
      "Simple and variable product catalog transfer with SKUs and images",
      "WooCommerce product categories restructured into Shopify collections",
      "Customer records and supported historical order export/import",
      "301 redirect mapping from /product/ and /product-category/ URLs",
      "Yoast / RankMath SEO titles and meta descriptions mapped to Shopify",
      "Shopify Payments, tax zones, and shipping rule configuration"
    ],
    deliverables: [
      { title: "Full Catalog & Variation Mapping", detail: "Clean conversion of WooCommerce attributes into Shopify product options, variants, and inventory counts." },
      { title: "Collection & Taxonomy Rebuild", detail: "Transforming categories and tags into structured Shopify smart and manual collections." },
      { title: "Customer & Supported Order Import", detail: "Migrating customer profiles, addresses, and historical order summaries cleanly where exported." },
      { title: "301 Redirect CSV Architecture", detail: "Mapping old product, category, and blog permalinks to new Shopify handles to reduce SEO disruption." },
      { title: "Metadata & Alt Text Transfer", detail: "Carrying over existing product/collection SEO titles, meta descriptions, and image alt attributes." },
      { title: "Staged Storefront & Checkout QA", detail: "Testing responsive layout, payments, taxes, and links in staging before DNS cutover." }
    ],
    benefits: [
      { title: "End Plugin Maintenance Overhead", detail: "Eliminate manual WordPress security updates, database tuning, and plugin version conflicts." },
      { title: "Protected Search Foundations", detail: "Clean 301 mapping and transferred metadata help search engines recognize your updated URLs." },
      { title: "Reliable Checkout Experience", detail: "Transition to Shopify's managed checkout infrastructure with international payment support." }
    ],
    process: [
      { step: "01", title: "WooCommerce & URL Audit", description: "Crawl existing WooCommerce URLs, inspect product variation structure, and audit active plugins." },
      { step: "02", title: "Data Extraction & Transformation", description: "Clean exported product, category, customer, and order files into Shopify-ready import formats." },
      { step: "03", title: "Shopify Store Setup & Design", description: "Configure your Online Store 2.0 theme, navigation, shipping zones, and payment gateways." },
      { step: "04", title: "Import, Redirects & QA Testing", description: "Import data, upload verified 301 redirect rules, transfer metadata, and verify links on staging." },
      { step: "05", title: "Domain Switch & Search Console Check", description: "Update DNS records, verify SSL, submit the Shopify XML sitemap, and review initial crawl logs." }
    ],
    visualType: "migration-woocommerce",
    visualCaption: "Example WooCommerce taxonomy and URL redirect mapping structure for Shopify.",
    portfolioPreview: {
      title: "Apparel Catalog Storefront Architecture",
      subtitle: "Example storefront structure by Sheun Hub",
      image: "/portfolio/summer.webp",
      link: "/portfolio#f2"
    },
    limitationsNote:
      "Customer passwords cannot be migrated for security reasons; customers set a new password via an activation flow. Complex custom WooCommerce subscription tokens or bespoke plugin data may require separate third-party app setup.",
    faqs: [
      {
        q: "How do you handle WooCommerce URLs like /product-category/ and /product/?",
        a: "We export your live URL inventory before migration and map each old category, product, and blog URL cleanly to its corresponding Shopify /collections/, /products/, or /blogs/ URL using Shopify 301 URL Redirects."
      },
      {
        q: "Will my product variations and SKUs transfer intact?",
        a: "Yes. We normalize WooCommerce variable product attributes into Shopify options (up to Shopify's supported variant limits) while retaining SKUs, pricing, weights, and inventory quantities."
      },
      {
        q: "What happens to active WooCommerce subscriptions or custom plugins?",
        a: "Custom WooCommerce plugin features do not run natively inside Shopify. During Step 01 assessment, we identify equivalent supported Shopify apps and outline any manual or provider-assisted steps required."
      },
      {
        q: "Can you keep our existing WordPress blog?",
        a: "Yes. We can either migrate your blog posts natively into Shopify Blogs with 301 redirects or advise on keeping an external blog setup depending on your editorial needs."
      }
    ],
    relatedServices: [
      { title: "All Shopify Migration Services", path: "/shopify-migration", description: "Explore our full five-stage migration methodology.", badge: "Overview" },
      { title: "Shopify Store Setup", path: "/services/setup", description: "Complete Online Store 2.0 theme configuration and launch setup.", badge: "Development" },
      { title: "Shopify SEO Optimization", path: "/services/seo", description: "Technical schema, collection structure, and Search Console tuning.", badge: "Optimization" },
      { title: "WooCommerce Migration Checklist", path: "/woocommerce-to-shopify-migration", description: "Read our detailed technical migration guide on the blog.", badge: "Guide" },
      { title: "Contact Sheun Hub", path: "/contact", description: "Send your store URL to discuss your migration scope.", badge: "Enquire" }
    ]
  },

  "wix-to-shopify": {
    id: "wix-to-shopify",
    slug: "wix-to-shopify",
    path: "/shopify-migration/wix-to-shopify",
    categoryId: "migration",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    isMigration: true,
    platformName: "Wix",
    seoTitle: "Wix to Shopify Migration Service | Clean Catalog Transfer | Sheun Hub",
    metaDescription:
      "Upgrade from Wix eCommerce to Shopify without broken links or messy catalogs. Product export, layout rebuild, 301 redirects, and checkout configuration by Sheun Hub.",
    keywords:
      "Wix to Shopify migration, move from Wix to Shopify, migrate Wix store to Shopify, Wix ecommerce migration, Sheun Hub",
    title: "Wix to Shopify Migration",
    h1: "Wix to Shopify Migration for Growing Retail Brands.",
    subtitle:
      "Outgrow Wix's e-commerce ceiling with structured product migration, responsive Online Store 2.0 design, reliable international shipping setup, and clean URL redirects.",
    primaryCta: "Request a Wix Migration Quote",
    problemHeadline: "Why Businesses Outgrow Wix Stores",
    problemSummary:
      "Wix helps early-stage businesses get online quickly, but growing merchants frequently hit limitations around complex collection filtering, scalable product variations, third-party fulfillment integrations, and rigid mobile layout behavior. Exporting directly from Wix also involves specific CSV formatting quirks and non-standard URL structures.",
    problemPoints: [
      "Wix /product-page/ URLs needing careful 1-to-1 redirect mapping to Shopify /products/.",
      "Manual Wix CSV exports requiring image URL cleanup and variant matrix normalization.",
      "Rebuilding drag-and-drop Wix sections into responsive Shopify Online Store 2.0 grids.",
      "Limited multi-currency, fulfillment, and app options compared to Shopify's ecosystem."
    ],
    solutionHeadline: "Clean Replatforming From Wix to Shopify",
    solutionSummary:
      "Sheun Hub extracts and formats your Wix catalog, rebuilds your visual brand identity cleanly inside a responsive Shopify theme, configures payments and shipping rules, and maps your legacy Wix links with 301 redirects so visitors and search crawlers find every page.",
    includedSummary: [
      "Wix product catalog, variant options, SKUs, and product photography cleanup",
      "Collection architecture replacing flat Wix store categories",
      "Responsive Shopify theme build inspired by or upgrading your Wix design",
      "Page and blog content migration into native Shopify templates",
      "1-to-1 301 redirect map for /product-page/ and store URLs",
      "Payment, domain DNS, and Search Console launch checklist"
    ],
    deliverables: [
      { title: "Catalog Normalization & Import", detail: "Cleaning Wix product export columns, multi-image formatting, and SKU attributes into Shopify." },
      { title: "Responsive Storefront Rebuild", detail: "Replacing freeform Wix positioning with structured, fast-loading Shopify sections across all viewports." },
      { title: "Collection & Filter Setup", detail: "Setting up clear category navigation and Search & Discovery storefront filtering." },
      { title: "301 Redirect Implementation", detail: "Redirecting indexed Wix product and information URLs cleanly to Shopify destinations." },
      { title: "SEO Metadata Preservation", detail: "Transferring page titles and meta descriptions across products, collections, and key pages." },
      { title: "Domain & Launch Cutover", detail: "Coordinating Wix DNS record updates, SSL activation, and post-launch verification." }
    ],
    benefits: [
      { title: "Scalable Storefront Architecture", detail: "Access Shopify collections, faceted filters, and cleaner mobile merchandising layouts." },
      { title: "Wider App & Fulfillment Support", detail: "Connect shipping carriers, ERP tools, and retention workflows cleanly." },
      { title: "Consistent Mobile Experience", detail: "Structured responsive grids avoid the alignment shifts common on drag-and-drop pages." }
    ],
    process: [
      { step: "01", title: "Wix Store & Export Audit", description: "Inspect your Wix Stores CSV schema, page count, custom forms, and indexed URLs." },
      { step: "02", title: "Catalog Cleaning & Formatting", description: "Restructure exported product options, media links, and collections for Shopify import." },
      { step: "03", title: "Shopify Theme & Layout Build", description: "Implement your brand colors, typography, homepage, and product page structure on Shopify." },
      { step: "04", title: "Data Import, Redirects & QA", description: "Upload products, pages, SEO metadata, and 301 redirects, then verify mobile and checkout flows." },
      { step: "05", title: "DNS Cutover & Post-Launch Review", description: "Point your domain to Shopify and verify sitemap submission and live redirects." }
    ],
    visualType: "migration-wix",
    visualCaption: "Example Wix Stores CSV restructuring and /product-page/ redirect flow.",
    limitationsNote:
      "Wix Stores does not export full historical order databases in the same format as enterprise carts; supported customer lists and product CSVs are migrated cleanly, with historical archive options discussed during planning.",
    faqs: [
      {
        q: "Can my Wix customer order history transfer to Shopify?",
        a: "Wix has export constraints around historical order records compared to platforms like WooCommerce. We review what your specific Wix plan exports during Step 01 and migrate all supported customer contact lists and catalog data cleanly."
      },
      {
        q: "Will my Wix store URLs break on Google after moving?",
        a: "We document your existing Wix page and /product-page/ URLs before switching DNS and create matching 301 redirects in Shopify so visitors clicking older links land on the right page."
      },
      {
        q: "Can I keep my domain registered elsewhere or at Wix?",
        a: "Yes. You can either update DNS A and CNAME records from your existing registrar to point to Shopify or transfer domain management later without downtime."
      }
    ],
    relatedServices: [
      { title: "Shopify Migration Overview", path: "/shopify-migration", description: "Explore our structured migration process across platforms.", badge: "Overview" },
      { title: "Shopify Store Development", path: "/shopify-development", description: "See how we structure scalable Shopify storefronts.", badge: "Development" },
      { title: "Shopify Speed Optimization", path: "/services/speed", description: "Keep your new Shopify storefront lean and fast on mobile.", badge: "Optimization" }
    ]
  },

  "wordpress-to-shopify": {
    id: "wordpress-to-shopify",
    slug: "wordpress-to-shopify",
    path: "/shopify-migration/wordpress-to-shopify",
    categoryId: "migration",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    isMigration: true,
    platformName: "WordPress",
    seoTitle: "WordPress to Shopify Migration Service | Content & Commerce | Sheun Hub",
    metaDescription:
      "Migrate your WordPress site or hybrid CMS store to Shopify while preserving editorial content, blog archives, permalinks, and metadata.",
    keywords:
      "WordPress to Shopify migration, migrate WordPress site to Shopify, WordPress blog to Shopify, Elementor to Shopify, WordPress ecommerce to Shopify, Sheun Hub",
    title: "WordPress to Shopify Migration",
    h1: "WordPress to Shopify Migration for Content-Driven Brands.",
    subtitle:
      "Transition your WordPress website, editorial blog archives, custom landing pages, and lightweight storefront plugins onto Shopify without losing the content structure that drives organic discovery.",
    primaryCta: "Request a WordPress Migration Quote",
    problemHeadline: "Moving Beyond Content-First WordPress Setups",
    problemSummary:
      "Unlike full WooCommerce deployments, many businesses run informational WordPress sites built with Elementor, Divi, or ACF alongside PayPal buttons, Stripe embeds, Easy Digital Downloads, or custom order forms. Moving to Shopify requires translating complex CMS pages, editorial blog posts, author metadata, and WordPress permalink rules cleanly rather than just importing a product spreadsheet.",
    problemPoints: [
      "Editorial blog posts and category archives carrying long-standing organic backlinks and traffic.",
      "Page-builder layouts (Elementor, Divi, WPBakery) relying on heavy shortcodes that do not map to Shopify.",
      "WordPress date-based or custom permalinks (/2024/05/post-name/) requiring precise 301 redirect rules.",
      "Transitioning fragmented checkout embeds or catalog pages into unified Shopify merchandising."
    ],
    solutionHeadline: "Preserving Editorial Authority While Enabling Shopify Commerce",
    solutionSummary:
      "Sheun Hub separates clean HTML content from WordPress shortcode clutter, migrates articles, images, and landing pages into native Shopify Online Store 2.0 templates and Metaobjects, builds your product catalog, and maps every legacy WordPress permalink through structured 301 redirects.",
    includedSummary: [
      "Editorial WordPress blog posts, featured images, tags, and clean formatting",
      "Core CMS pages rebuilt natively without shortcode bloat",
      "Conversion of catalog listings or payment-embed items into native Shopify products",
      "Date-based or custom WordPress permalink 301 redirect mapping",
      "SEO titles, meta descriptions, and alt text preservation",
      "Guidance on full migration vs subdomain WordPress hybrid architecture when appropriate"
    ],
    deliverables: [
      { title: "Editorial Content & Media Extraction", detail: "Sanitizing WordPress XML/REST exports to remove Elementor/Divi shortcodes while retaining clean headings and images." },
      { title: "Native Shopify Page & Template Rebuild", detail: "Converting key WordPress informational pages into fast, editable Online Store 2.0 sections." },
      { title: "Product & Checkout Consolidation", detail: "Setting up true Shopify products, inventory, taxes, and checkout to replace scattered embed forms." },
      { title: "Custom Permalink 301 Redirect Matrix", detail: "Preserving /category/, /tag/, and date-stamped article URLs with targeted Shopify redirects." },
      { title: "Metaobject & Structured Content Setup", detail: "Using Shopify Metaobjects where repeating content blocks like guides, FAQs, or lookbooks are needed." },
      { title: "Search Console & Sitemap Handover", detail: "Confirming XML sitemap cleanliness and checking post-launch crawl responses." }
    ],
    benefits: [
      { title: "Unified Content and Checkout", detail: "Keep your brand story, guides, and products inside a single secure commerce platform." },
      { title: "Cleaner Codebase", detail: "Replace plugin-heavy page builder markup with lightweight native Shopify Liquid templates." },
      { title: "Preserved Content Links", detail: "Detailed permalink redirects keep inbound editorial links pointing to active articles." }
    ],
    process: [
      { step: "01", title: "WordPress Content & Permalink Audit", description: "Inventory posts, pages, custom post types, plugins, and existing WordPress permalink patterns." },
      { step: "02", title: "Content Sanitization & Structuring", description: "Clean exported HTML content, map images to Shopify CDN hosting, and structure product data." },
      { step: "03", title: "Shopify Theme & Template Build", description: "Create readable blog templates, landing layouts, and merchandising pages in Online Store 2.0." },
      { step: "04", title: "Import, Redirect Mapping & QA", description: "Publish migrated articles and products, apply 301 redirects, and check all internal links." },
      { step: "05", title: "Launch & Indexing Verification", description: "Switch DNS cleanly, verify SSL, and submit the consolidated Shopify sitemap in Search Console." }
    ],
    visualType: "migration-wordpress",
    visualCaption: "Example WordPress editorial archive and shortcode-to-OS 2.0 template conversion.",
    limitationsNote:
      "If your site relies on highly specialized WordPress membership or custom database plugins, we assess during discovery whether Shopify apps replicate that workflow or whether a hybrid setup makes more sense.",
    faqs: [
      {
        q: "How is WordPress to Shopify different from WooCommerce to Shopify?",
        a: "WooCommerce migrations center on complex product variation matrices, SKUs, tax rules, and order histories. WordPress migrations focus on editorial websites, page-builder layouts (Elementor/Divi), custom post types, and preserving content-heavy blog SEO while introducing native Shopify e-commerce."
      },
      {
        q: "Will my WordPress blog images break if I shut down WordPress hosting?",
        a: "No. We import and re-host article images directly inside Shopify CDN files and rewrite image references so you can safely retire your old WordPress server."
      },
      {
        q: "What if we have WordPress custom post types like Recipes or Lookbooks?",
        a: "Shopify Metaobjects and custom page templates let us structure repeatable content cleanly without relying on fragile WordPress plugins."
      }
    ],
    relatedServices: [
      { title: "WooCommerce to Shopify Migration", path: "/shopify-migration/woocommerce-to-shopify", description: "For full WooCommerce product and order migrations.", badge: "E-Commerce" },
      { title: "Custom Liquid Development", path: "/services/custom", description: "Custom Shopify templates and Metaobject displays.", badge: "Development" },
      { title: "Shopify SEO Optimization", path: "/services/seo", description: "Ensure migrated articles and collections retain clean structure.", badge: "Optimization" }
    ]
  },

  "squarespace-to-shopify": {
    id: "squarespace-to-shopify",
    slug: "squarespace-to-shopify",
    path: "/shopify-migration/squarespace-to-shopify",
    categoryId: "migration",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    isMigration: true,
    platformName: "Squarespace",
    seoTitle: "Squarespace to Shopify Migration Service | Sheun Hub",
    metaDescription:
      "Migrate from Squarespace Commerce to Shopify without sacrificing your clean aesthetic. Product export cleanup, theme styling, 301 redirects, and launch QA.",
    keywords:
      "Squarespace to Shopify migration, move from Squarespace to Shopify, Squarespace ecommerce migration, Squarespace to Shopify service, Sheun Hub",
    title: "Squarespace to Shopify Migration",
    h1: "Squarespace to Shopify Migration With Design Polish Intact.",
    subtitle:
      "Keep the refined visual feel your brand built on Squarespace while unlocking Shopify's multi-currency checkout, deeper collection filtering, shipping automation, and e-commerce app ecosystem.",
    primaryCta: "Request a Squarespace Migration Quote",
    problemHeadline: "When Squarespace Limits E-Commerce Scale",
    problemSummary:
      "Squarespace excels for minimal portfolios and starter shops, but growing retail brands run into bottlenecks when scaling multi-region shipping rules, localized pricing, customer accounts, inventory workflows, and advanced merchandising filters. Moving out requires careful cleaning of Squarespace CSV formats and rebuilding grid aesthetics on Shopify.",
    problemPoints: [
      "Squarespace CSV exports lacking clean hierarchical collection and metafield structure.",
      "Shop URL patterns (/shop/p/product-slug) needing systematic 301 redirects to /products/.",
      "Desire to maintain clean editorial typography and spacing rather than downgrading to cluttered templates.",
      "Need for deeper tax, shipping zone, and international checkout flexibility."
    ],
    solutionHeadline: "Refined Storefront Transition From Squarespace",
    solutionSummary:
      "Sheun Hub extracts your Squarespace products, variants, pages, and blog content, translates your editorial design direction into a fast Shopify Online Store 2.0 theme, sets up clean shipping and payment rules, and configures 301 redirects across every legacy URL.",
    includedSummary: [
      "Squarespace product CSV cleanup, variant mapping, and high-res image import",
      "Editorial aesthetic preserved on a modern Shopify Online Store 2.0 theme",
      "301 redirects mapping /shop/p/ and category query URLs where supported",
      "About, FAQ, Contact, and blog article migration",
      "International shipping profiles, tax setup, and Shopify Payments",
      "Thorough mobile, cart, and redirect QA prior to DNS switch"
    ],
    deliverables: [
      { title: "Product & Variant Cleansing", detail: "Formatting Squarespace export files so variants, SKUs, and galleries display accurately on Shopify." },
      { title: "Editorial Design Translation", detail: "Applying your brand typography, whitespace, and gallery cadence inside Shopify OS 2.0." },
      { title: "Collection & Navigation Hierarchy", detail: "Replacing basic Squarespace categories with scalable Shopify collections and filters." },
      { title: "URL Redirect & Metadata Mapping", detail: "Configuring 301 redirects and migrating page titles and meta descriptions." },
      { title: "Shipping & International Market Config", detail: "Setting up carrier zones, rates, and multi-currency options ready for global buyers." },
      { title: "Cutover & Post-Launch Verification", detail: "Smooth DNS cutover and Google Search Console sitemap submission." }
    ],
    benefits: [
      { title: "Design Continuity", detail: "Your brand keeps its calm, elevated presentation without looking like a generic template." },
      { title: "Stronger E-Commerce Engine", detail: "Gain flexible shipping zones, inventory tracking, and modern payment options." },
      { title: "Cleaner Collection Discovery", detail: "Shoppers can filter products by size, color, or category cleanly on mobile and desktop." }
    ],
    process: [
      { step: "01", title: "Squarespace Audit & Export Review", description: "Audit your Squarespace version (7.0 vs 7.1), CSV catalog data, and URL paths." },
      { step: "02", title: "Data Restructuring", description: "Clean variant rows, product descriptions, image URLs, and collection groupings." },
      { step: "03", title: "Shopify Design Implementation", description: "Configure a clean Shopify theme matching your typography, palette, and editorial flow." },
      { step: "04", title: "Import, Redirects & Checkout Testing", description: "Import catalog and content, load 301 redirects, and run end-to-end test orders." },
      { step: "05", title: "Domain Transfer & Launch QA", description: "Update DNS settings and verify live redirects, SSL, and Search Console indexing." }
    ],
    visualType: "migration-squarespace",
    visualCaption: "Example Squarespace editorial layout translated into Online Store 2.0 sections.",
    portfolioPreview: {
      title: "LumiereSkin Minimalist Storefront",
      subtitle: "Example clean luxury aesthetic by Sheun Hub",
      image: "/portfolio/lumiereskin.webp",
      link: "/portfolio#b2"
    },
    limitationsNote:
      "Squarespace exports product catalogs cleanly via CSV, while customer accounts and historical order logs have export limitations on older plans. We review exact export availability during the initial assessment.",
    faqs: [
      {
        q: "Can you preserve my minimalist Squarespace layout on Shopify?",
        a: "Yes. We customize a clean Online Store 2.0 theme with balanced whitespace, typography, and structured sections so your brand feels cohesive and elevated."
      },
      {
        q: "What happens to Squarespace category filter URLs like ?category=Shoes?",
        a: "While query-string redirects behave differently from static path redirects, we map all indexed static URLs (/shop/p/...) to their clean Shopify collection and product equivalents."
      },
      {
        q: "Does Squarespace domain transfer lock my site offline?",
        a: "We recommend pointing DNS records to Shopify first before transferring domain registration if needed, keeping transition downtime minimal."
      }
    ],
    relatedServices: [
      { title: "Shopify Migration Overview", path: "/shopify-migration", description: "Compare all platform migration workflows.", badge: "Overview" },
      { title: "Custom Liquid Development", path: "/services/custom", description: "Bespoke theme sections for editorial storytelling.", badge: "Development" },
      { title: "Conversion Rate Optimization", path: "/services/cro", description: "Refine product pages for higher shopper clarity.", badge: "Optimization" }
    ]
  },

  "etsy-to-shopify": {
    id: "etsy-to-shopify",
    slug: "etsy-to-shopify",
    path: "/shopify-migration/etsy-to-shopify",
    categoryId: "migration",
    categoryName: "Shopify Migration",
    categoryPath: "/shopify-migration",
    isMigration: true,
    platformName: "Etsy",
    seoTitle: "Etsy to Shopify Migration Service | Launch Your Brand Store | Sheun Hub",
    metaDescription:
      "Turn your Etsy shop into an independent Shopify brand store. Clean Etsy CSV listing migration, variant mapping, domain setup, and retention readiness by Sheun Hub.",
    keywords:
      "Etsy to Shopify migration, move from Etsy to Shopify, migrate Etsy shop to Shopify, Etsy store to Shopify, Sheun Hub",
    title: "Etsy to Shopify Migration",
    h1: "Etsy to Shopify Migration to Own Your Brand and Customer Experience.",
    subtitle:
      "Transition your Etsy product listings into an independent Shopify storefront where you control branding, merchandising, repeat customer relationships, and marketplace fee exposure.",
    primaryCta: "Request an Etsy Migration Quote",
    problemHeadline: "Why Established Etsy Sellers Launch on Shopify",
    problemSummary:
      "Etsy provides marketplace discovery, but sellers eventually face rising transaction fees, shifting search algorithms, competitor ads placed directly on their own listing pages, and restricted brand control. Moving to Shopify lets you keep selling where appropriate while building an independent storefront you truly own.",
    problemPoints: [
      "Etsy CSV exports combining options and titles in ways that need careful cleanup for Shopify.",
      "No native customer email list or brand-controlled checkout experience on Etsy alone.",
      "Generic storefront layout that fails to distinguish handmade or niche quality brands.",
      "Need to build Google SEO, brand domain trust, and clear shipping policies from scratch."
    ],
    solutionHeadline: "Independent Shopify Storefront Built From Your Etsy Catalog",
    solutionSummary:
      "Sheun Hub transforms your Etsy CSV catalog into cleanly structured Shopify products and collections, designs a trustworthy standalone storefront around your brand story, configures shipping profiles and taxes, and prepares technical SEO and email capture foundations.",
    includedSummary: [
      "Etsy CSV product listing export cleanup and Shopify catalog import",
      "Variation mapping (sizes, colors, materials, personalization notes)",
      "Collection merchandising replacing basic Etsy shop sections",
      "Branded Shopify Online Store 2.0 storefront design with trust and policy pages",
      "SEO-friendly product titles, handles, and meta descriptions",
      "Newsletter opt-in and optional supported Etsy review/sync app setup"
    ],
    deliverables: [
      { title: "Etsy Listing & Photo Import", detail: "Converting Etsy listing exports, high-resolution images, and variant options into clean Shopify products." },
      { title: "Custom Product Personalization Setup", detail: "Supporting engraved notes or custom order fields via clean Shopify line-item properties or apps." },
      { title: "Branded Storefront & Navigation", detail: "Designing collections, About page, shipping/returns policies, and homepage storytelling." },
      { title: "SEO Title & Handle Refinement", detail: "Translating keyword-stuffed Etsy titles into clean, customer-readable Shopify titles and SEO tags." },
      { title: "Domain, Payments & Shipping Config", detail: "Connecting your custom domain, Shopify Payments, and domestic/international shipping tiers." },
      { title: "Compliant Retention Foundations", detail: "Setting up brand email capture so future customers stay connected with your store directly." }
    ],
    benefits: [
      { title: "No Competitor Ads on Product Pages", detail: "Visitors browse only your catalog without marketplace distractions." },
      { title: "Full Brand Ownership", detail: "Build search equity on your own domain name and control merchandising layout." },
      { title: "Multi-Channel Optionality", detail: "Shopify lets you build direct sales while choosing whether to keep Etsy active as a secondary channel." }
    ],
    process: [
      { step: "01", title: "Etsy Catalog & Brand Review", description: "Inspect your Etsy CSV export, variant structures, custom order options, and target domain." },
      { step: "02", title: "Listing Cleanup & SEO Naming", description: "Refine titles, tags, SKUs, and descriptions for standalone web shoppers and search engines." },
      { step: "03", title: "Shopify Storefront Design", description: "Configure a clean, trustworthy Shopify theme highlighting product craft and brand policies." },
      { step: "04", title: "Catalog Import & Personalization QA", description: "Verify variant pricing, images, line-item options, shipping rates, and mobile checkout." },
      { step: "05", title: "Launch & Ongoing Channel Guidance", description: "Go live on your custom domain with sitemap submission and optional retention app setup." }
    ],
    visualType: "migration-etsy",
    visualCaption: "Example Etsy marketplace listing converted into a standalone Shopify brand product page.",
    limitationsNote:
      "Because Etsy hosts shops on its own marketplace domain rather than your custom URL, traditional 301 domain redirects from etsy.com are not possible. Additionally, Etsy restricts exporting buyer email lists directly without prior consent, and review migration depends on approved third-party import tools.",
    faqs: [
      {
        q: "Can I keep my Etsy shop open while launching my Shopify store?",
        a: "Yes. Many merchants launch Shopify as their flagship brand store while keeping Etsy active during the transition, optionally connecting inventory sync tools if needed."
      },
      {
        q: "Can you transfer my Etsy reviews and customer emails?",
        a: "Etsy limits direct buyer email exports for external marketing unless customers opted in separately. Reviews can often be imported cleanly using supported Shopify review apps and official export tools, which we advise on during scoping."
      },
      {
        q: "How do you handle custom personalization fields from Etsy?",
        a: "We configure clean Shopify Liquid line-item property fields or compatible product options apps so buyers can enter customization text seamlessly."
      }
    ],
    relatedServices: [
      { title: "Shopify Migration Overview", path: "/shopify-migration", description: "Review all five migration stages and supported data.", badge: "Overview" },
      { title: "Shopify Store Setup", path: "/services/setup", description: "Full launch configuration for new direct-to-consumer brands.", badge: "Development" },
      { title: "Email & SMS Marketing", path: "/services/email-marketing", description: "Build owned customer retention flows once your store is live.", badge: "Retention" }
    ]
  },

  // CATEGORY 2: SHOPIFY STORE DEVELOPMENT (5 INDIVIDUAL PAGES)
  "setup": {
    id: "setup",
    slug: "setup",
    path: "/services/setup",
    categoryId: "development",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    isMigration: false,
    seoTitle: "Shopify Store Setup Service | Launch-Ready Storefronts | Sheun Hub",
    metaDescription:
      "Complete Shopify store setup by Sheun Hub. Store planning, Online Store 2.0 theme implementation, collections, payments, shipping, and pre-launch testing.",
    keywords:
      "Shopify store setup, Shopify storefront setup, build Shopify store, launch Shopify store, Shopify developer, Sheun Hub",
    title: "Shopify Store Setup",
    h1: "Launch Your Shopify Store on a Clean, Conversion-Ready Foundation.",
    subtitle:
      "End-to-end Shopify store setup covering store planning, Online Store 2.0 theme configuration, product architecture, payments, international shipping rules, essential legal pages, and pre-launch testing.",
    primaryCta: "Discuss Your Store Setup",
    problemHeadline: "The Cost of a Rushed Store Launch",
    problemSummary:
      "Launching an e-commerce store involves dozens of technical and merchandising decisions across theme templates, shipping zones, tax calculations, payment capture settings, and mobile usability. Skipping structured setup frequently results in broken checkout shipping quotes, confusing navigation, and low shopper trust on launch day.",
    problemPoints: [
      "Unconfigured shipping rates causing unexpected checkout errors or lost margin.",
      "Cluttered homepage sections and missing product detail hierarchy on mobile devices.",
      "Missing or generic store policies, contact clarity, and legal footer structure.",
      "Incomplete domain DNS, currency, and foundational SEO page settings."
    ],
    solutionHeadline: "Structured, Launch-Ready Shopify Implementation",
    solutionSummary:
      "Sheun Hub configures your complete Shopify storefront using a clean Online Store 2.0 theme tailored to your brand palette and catalog size. Every collection, shipping zone, payment gateway, and core page is checked thoroughly before launch.",
    includedSummary: [
      "Store architecture & Online Store 2.0 theme selection/customization",
      "Product catalog, variants, collections, and navigation menu setup",
      "Payment gateway configuration (Shopify Payments, PayPal, local methods)",
      "Shipping profiles, weight/price rates, and tax region configuration",
      "Essential pages (About, Contact, FAQ, Shipping, Privacy, Terms)",
      "Mobile testing, foundational SEO titles/URLs, and domain connection"
    ],
    deliverables: [
      { title: "Theme Implementation & Brand Styling", detail: "Configuring typography, colors, header navigation, and modular homepage sections aligned with your brand." },
      { title: "Catalog & Collection Architecture", detail: "Uploading initial products with structured options, SKU fields, and clean category collections." },
      { title: "Payment & Shipping Setup", detail: "Verifying checkout payment providers, test transactions, and domestic/international shipping zones." },
      { title: "Essential Trust & Policy Pages", detail: "Setting up Contact, FAQ, Refund, Shipping, and Privacy pages cleanly in header and footer menus." },
      { title: "Foundational On-Page SEO", detail: "Clean URL handles, structured headings, image alt text, and Search Console sitemap readiness." },
      { title: "Pre-Launch Quality Assurance", detail: "End-to-end verification across mobile, tablet, and desktop screen sizes." }
    ],
    benefits: [
      { title: "Ready for Real Transactions", detail: "Avoid launch-day surprises with tested checkout, shipping, and notification emails." },
      { title: "Easy Team Management", detail: "Built on native Online Store 2.0 templates so your team can update banners and products easily." },
      { title: "International Readiness", detail: "Clean currency and market setup for selling across the US, UK, Canada, Australia, and Europe." }
    ],
    process: [
      { step: "01", title: "Store Planning & Asset Collection", description: "Review your product catalog, brand assets, shipping destinations, and target theme." },
      { step: "02", title: "Theme & Navigation Design", description: "Configure storefront styling, header menus, footer structure, and responsive homepage sections." },
      { step: "03", title: "Products, Payments & Shipping", description: "Load products, build collections, configure checkout providers, and set shipping tiers." },
      { step: "04", title: "Essential Pages & Basic App Setup", description: "Publish policy pages, install essential analytics/review apps cleanly, and review SEO fields." },
      { step: "05", title: "Testing & Launch Handover", description: "Verify test orders, connect your primary domain, and walk through store administration." }
    ],
    visualType: "dev-setup",
    visualCaption: "Example launch-ready Shopify storefront configuration and checkout readiness layout.",
    portfolioPreview: {
      title: "Momento Apparel Storefront",
      subtitle: "Storefront design showcase by Sheun Hub",
      image: "/portfolio/momento.webp",
      link: "/portfolio#f3"
    },
    faqs: [
      {
        q: "Should we choose a free Shopify theme or a paid Online Store 2.0 theme?",
        a: "Shopify's free themes like Dawn provide a clean, fast foundation for many catalogs, while paid themes add built-in merchandising layouts (mega menus, swatches, quick-add drawers) that can reduce third-party app dependencies. We help you choose based on your catalog."
      },
      {
        q: "Will I be able to edit text, images, and products myself after launch?",
        a: "Yes. Everything is organized inside Shopify's visual Theme Editor and standard admin panels so your team stays in full control."
      },
      {
        q: "Are domain connection and store email forwarding included?",
        a: "Yes, we connect your custom domain DNS records cleanly and guide your business email routing setup."
      }
    ],
    relatedServices: [
      { title: "Shopify Store Development Overview", path: "/shopify-development", description: "Explore all storefront build and engineering capabilities.", badge: "Overview" },
      { title: "Custom Liquid Development", path: "/services/custom", description: "Add bespoke theme features beyond standard settings.", badge: "Custom Code" },
      { title: "Shopify SEO Optimization", path: "/services/seo", description: "Strengthen technical search structure post-launch.", badge: "SEO" }
    ]
  },

  "dropshipping": {
    id: "dropshipping",
    slug: "dropshipping",
    path: "/services/dropshipping",
    categoryId: "development",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    isMigration: false,
    seoTitle: "Dropshipping Store Build on Shopify | Branded Setup | Sheun Hub",
    metaDescription:
      "Build a credible Shopify dropshipping store with structured product presentation, supported supplier integrations, shipping setup, and clean UX by Sheun Hub.",
    keywords:
      "Shopify dropshipping store build, dropshipping store development, branded dropshipping Shopify, Zendrop DSers setup, Sheun Hub",
    title: "Dropshipping Store Build",
    h1: "Dropshipping Store Builds Engineered Around Brand Credibility.",
    subtitle:
      "Replace generic template layouts with a cleanly structured Shopify dropshipping storefront featuring curated product presentation, supported supplier integration, clear shipping expectations, and friction-free navigation.",
    primaryCta: "Discuss Your Dropshipping Build",
    problemHeadline: "Why Generic Dropshipping Stores Fail to Convert",
    problemSummary:
      "Most dropshipping storefronts struggle because they look rushed: unedited supplier titles, mismatched product photography, unclear shipping policies, and aggressive popups erode buyer trust within seconds. Without clean product architecture and reliable fulfillment syncing, paid traffic bounces before reaching checkout.",
    problemPoints: [
      "Raw supplier titles, messy variant labels, and inconsistent sizing charts.",
      "Cluttered themes packed with countdown timers and untrustworthy badges.",
      "Manual order forwarding errors when supplier apps are poorly mapped.",
      "Missing shipping timeframe transparency leading to chargebacks and support tickets."
    ],
    solutionHeadline: "Structured, Trust-Focused Dropshipping Architecture",
    solutionSummary:
      "Sheun Hub builds streamlined Shopify dropshipping storefronts focused on clear product storytelling, coherent collection navigation, supported supplier app integration (where available in your region), accurate shipping profile setup, and responsive mobile UX.",
    includedSummary: [
      "Clean Online Store 2.0 storefront branded around your niche",
      "Curated product formatting (rewritten titles, structured specs, organized variants)",
      "Supported supplier app configuration (e.g., DSers, Zendrop, CJdropshipping, Spocket)",
      "Clear shipping zones, delivery expectation pages, and legal policies",
      "Responsive mobile product pages with structured media and trust clarity",
      "Essential analytics pixel and checkout readiness checks"
    ],
    deliverables: [
      { title: "Branded Theme Customization", detail: "Clean color palette, cohesive typography, and distraction-free navigation." },
      { title: "Supplier Integration & Sync", detail: "Connecting supported fulfillment apps and mapping product variants cleanly." },
      { title: "Product Page Formatting", detail: "Structuring descriptions, variant selectors, sizing guidance, and clean photography." },
      { title: "Shipping & Policy Transparency", detail: "Configuring clear shipping rates, tracking pages, and refund guidelines." },
      { title: "Mobile Checkout Readiness", detail: "Verifying Add to Cart behavior, cart drawer messaging, and payment gateways." },
      { title: "Store Operations Walkthrough", detail: "Guidance on order fulfillment sync and catalog expansion." }
    ],
    benefits: [
      { title: "Stronger First Impressions", detail: "Cohesive visual layout avoids the typical rushed template look." },
      { title: "Streamlined Order Routing", detail: "Supported supplier integrations reduce manual copying errors during fulfillment." },
      { title: "Clear Shopper Expectations", detail: "Structured shipping details and policy pages build customer confidence." }
    ],
    process: [
      { step: "01", title: "Niche & Supplier Assessment", description: "Confirm your niche positioning, target shipping regions, and supported fulfillment app." },
      { step: "02", title: "Storefront Architecture", description: "Set up collection hierarchy, navigation structure, and clean brand styling." },
      { step: "03", title: "Product Formatting & Mapping", description: "Import selected products, clean variant names, and organize persuasive product details." },
      { step: "04", title: "Shipping, Policies & App Setup", description: "Configure rates, legal policies, tracking pages, and essential storefront utilities." },
      { step: "05", title: "Checkout QA & Handover", description: "Test supplier order sync flow and prepare your store for launch." }
    ],
    visualType: "dev-dropshipping",
    visualCaption: "Example dropshipping storefront merchandising structure and fulfillment integration flow.",
    portfolioPreview: {
      title: "Pupp's Pet Storefront Concept",
      subtitle: "Niche storefront presentation by Sheun Hub",
      image: "/portfolio/pupps.webp",
      link: "/portfolio#p3"
    },
    faqs: [
      {
        q: "Which supplier integrations do you support?",
        a: "We configure widely used Shopify-compatible integrations such as DSers, Zendrop, Spocket, and CJdropshipping, subject to each app's regional availability and merchant plan."
      },
      {
        q: "Do you guarantee dropshipping sales or ad profitability?",
        a: "No developer can guarantee sales volume because results depend on product-market fit, pricing, ad creatives, and customer service. We deliver a clean, credible technical storefront built to support your marketing."
      },
      {
        q: "Can you integrate a standalone fulfillment agent instead of public apps?",
        a: "Where your supplier provides a supported Shopify private integration or CSV order export workflow, we can configure order routing accordingly."
      }
    ],
    relatedServices: [
      { title: "Shopify Store Development", path: "/shopify-development", description: "Compare all store build options.", badge: "Overview" },
      { title: "Best Dropshipping Apps Guide", path: "/best-dropshipping-apps", description: "Compare sourcing and fulfillment workflows.", badge: "Guide" },
      { title: "Fashion Dropshipping Guide", path: "/fashion-dropshipping-guide", description: "Structuring apparel variants and size guides.", badge: "Guide" }
    ]
  },

  "custom": {
    id: "custom",
    slug: "custom",
    path: "/services/custom",
    categoryId: "development",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    isMigration: false,
    seoTitle: "Custom Shopify Liquid Development & Sections | Sheun Hub",
    metaDescription:
      "Bespoke Shopify Liquid development, custom Online Store 2.0 sections, metafield layouts, and lightweight storefront features without app bloat.",
    keywords:
      "custom Shopify Liquid development, Shopify Liquid developer, custom Shopify sections, bespoke Shopify theme code, Sheun Hub",
    title: "Custom Shopify Liquid Development",
    h1: "Custom Shopify Liquid Development Tailored to Your Storefront.",
    subtitle:
      "Extend your Shopify theme cleanly with bespoke Online Store 2.0 sections, custom Liquid templates, Metafield integrations, and tailored interactive storefront features built without heavy third-party page builders.",
    primaryCta: "Discuss Custom Liquid Work",
    problemHeadline: "When Standard Theme Settings Hold Your Store Back",
    problemSummary:
      "Out-of-the-box theme blocks rarely match every merchandising workflow. Brands often compensate by stacking heavy page-builder apps or multiple single-purpose widgets, which introduces layout shifts, mismatched typography, recurring monthly app fees, and slow JavaScript execution.",
    problemPoints: [
      "Theme presets unable to display custom product comparisons, ingredient tabs, or bundle builders.",
      "Bloated page-builder apps adding unnecessary CSS and JavaScript overhead.",
      "Hardcoded edits that break or overwrite easily when updating theme versions.",
      "Difficulty editing custom blocks cleanly inside Shopify's visual Theme Editor."
    ],
    solutionHeadline: "Native Online Store 2.0 Liquid Engineering",
    solutionSummary:
      "Sheun Hub writes clean, modular Liquid, HTML, CSS, and vanilla JavaScript organized with proper JSON schema settings. Your team gets custom product layouts, dynamic Metafield displays, tailored mega menus, and interactive cart or swatch components editable directly in the Theme Customizer.",
    includedSummary: [
      "Custom Shopify Online Store 2.0 sections with editable schema blocks",
      "Dynamic Metafield and Metaobject template integration",
      "Tailored product page layouts, bundle logic, and variant selectors",
      "Custom cart drawer upsells or free-shipping progress bars in native Liquid",
      "Lightweight CSS and vanilla JavaScript with zero jQuery bloat",
      "Staged development on an unpublished duplicate theme"
    ],
    deliverables: [
      { title: "Modular OS 2.0 Sections", detail: "Reusable drag-and-drop sections with clean editor controls for text, images, and spacing." },
      { title: "Metafield & Metaobject Rendering", detail: "Structured dynamic data templates for technical specs, size guides, or store locators." },
      { title: "Custom Product & Collection Layouts", detail: "Specialized merchandising grids, color swatches, and filtering enhancements." },
      { title: "Interactive Frontend Components", detail: "Slide-out drawers, quick-add controls, and custom forms coded cleanly without heavy libraries." },
      { title: "Clean CSS & Theme Compatibility", detail: "Scoped styling respecting your theme's typography, spacing variables, and dark/light rules." },
      { title: "Cross-Browser & Mobile Testing", detail: "Verified responsiveness and clean code documentation before live publishing." }
    ],
    benefits: [
      { title: "Lower App Dependency", detail: "Replace monthly widget subscriptions with permanent, lightweight native theme functionality." },
      { title: "Full Editor Control", detail: "Merchant teams can update images, copy, and block order without touching Liquid files." },
      { title: "Cleaner Storefront Performance", detail: "Avoid third-party script delays caused by external builder iframes and bloated JS bundles." }
    ],
    process: [
      { step: "01", title: "Feature & Design Specification", description: "Define exact layout behavior, Metafield data requirements, and Theme Editor controls." },
      { step: "02", title: "Theme Audit & Duplicate Setup", description: "Clone your active theme into a safe staging environment and review existing architecture." },
      { step: "03", title: "Liquid, CSS & JS Implementation", description: "Develop modular sections, templates, and schema settings following Shopify OS 2.0 patterns." },
      { step: "04", title: "Interactive & Responsive QA", description: "Test custom sections with varied product inventories across mobile and desktop browsers." },
      { step: "05", title: "Live Merge & Team Guide", description: "Publish safely and provide a concise walkthrough on managing the new customizer blocks." }
    ],
    visualType: "dev-liquid",
    visualCaption: "Example Online Store 2.0 JSON section schema and modular storefront component preview.",
    portfolioPreview: {
      title: "OFINO Custom Product Experience",
      subtitle: "Tailored storefront UI showcase by Sheun Hub",
      image: "/portfolio/ofino.webp",
      link: "/portfolio#b3"
    },
    faqs: [
      {
        q: "Will I be able to edit the custom sections without coding?",
        a: "Yes. Every section includes native Shopify schema settings so you can adjust copy, imagery, links, and toggles directly inside the Shopify Theme Editor."
      },
      {
        q: "Can you build custom checkout layouts?",
        a: "Shopify restricts checkout DOM editing on Standard/Advanced plans. Checkout UI Extensions are supported exclusively on Shopify Plus, which we cover on our Shopify Plus Development page."
      },
      {
        q: "Will custom code keep me from updating my theme later?",
        a: "Writing isolated, modular section files makes theme updates significantly easier to merge compared to scattering edits across core theme files."
      }
    ],
    relatedServices: [
      { title: "Shopify Store Development", path: "/shopify-development", description: "Explore all Shopify development capabilities.", badge: "Overview" },
      { title: "Shopify Plus Development", path: "/services/plus", description: "Supported Checkout Extensibility and enterprise customizations.", badge: "Enterprise" },
      { title: "Shopify Speed Optimization", path: "/services/speed", description: "Audit and streamline existing theme code and scripts.", badge: "Performance" }
    ]
  },

  "plus": {
    id: "plus",
    slug: "plus",
    path: "/services/plus",
    categoryId: "development",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    isMigration: false,
    seoTitle: "Shopify Plus Development & Upgrades | Enterprise Config | Sheun Hub",
    metaDescription:
      "Shopify Plus development, Checkout Extensibility configuration, Shopify Functions, B2B wholesale setup, and multi-store expansion support by Sheun Hub.",
    keywords:
      "Shopify Plus development, Shopify Plus upgrades, Checkout Extensibility, Shopify B2B setup, Shopify Functions, Sheun Hub",
    title: "Shopify Plus Development & Upgrades",
    h1: "Shopify Plus Development for High-Volume and Multi-Market Brands.",
    subtitle:
      "Practical technical implementation for Shopify Plus stores including Checkout Extensibility configuration, supported B2B wholesale setup, multi-store expansion workflows, and advanced theme integrations.",
    primaryCta: "Discuss Shopify Plus Scope",
    problemHeadline: "Scaling Complexity Beyond Standard Shopify Plans",
    problemSummary:
      "High-volume brands transitioning to or operating on Shopify Plus face strict architectural requirements: deprecated checkout.liquid customizations must move cleanly to Checkout Extensibility, wholesale buyers require structured B2B company profiles and price lists, and international storefronts need coherent Shopify Markets or expansion store setups.",
    problemPoints: [
      "Legacy checkout.liquid snippets facing deprecation and needing migration to Checkout Extensibility.",
      "Wholesale customers requiring structured B2B catalogs, payment terms, and company accounts.",
      "Coordinating multi-store or localized expansion themes without duplicating manual effort.",
      "Connecting external ERP, warehouse, or fulfillment endpoints reliably."
    ],
    solutionHeadline: "Supported, Upgrade-Safe Shopify Plus Engineering",
    solutionSummary:
      "Sheun Hub implements supported Shopify Plus capabilities cleanly, focusing on Checkout Extensibility blocks and apps, B2B storefront configuration, multi-store theme synchronization, and stable API/integration handoffs without brittle workarounds.",
    includedSummary: [
      "Checkout Extensibility configuration (checkout blocks, branding API, supported extensions)",
      "Shopify B2B company profiles, catalogs, and wholesale pricing configuration",
      "Multi-store / Shopify Markets expansion architecture and theme deployment",
      "Technical transition planning when upgrading from standard plans to Shopify Plus",
      "Integration coordination for ERPs, 3PLs, and Shopify Flow automation"
    ],
    deliverables: [
      { title: "Checkout Extensibility Setup", detail: "Implementing supported checkout trust elements, custom fields, and branding customization cleanly." },
      { title: "B2B Wholesale Configuration", detail: "Structuring B2B customer companies, volume catalogs, and tax/payment term settings." },
      { title: "Expansion & Multi-Store Alignment", detail: "Maintaining consistent theme codebases and localized settings across regional stores." },
      { title: "Shopify Flow & Script Transitions", detail: "Automating operational tagging and moving eligible legacy script logic to supported setups." },
      { title: "Integration & Webhook Coordination", detail: "Testing data flow with third-party logistics, ERP connectors, and webhooks." },
      { title: "Pre-Rollout Load & Checkout QA", detail: "Thorough sandbox testing across B2B, DTC, and international checkout currencies." }
    ],
    benefits: [
      { title: "Upgrade Compliance", detail: "Move away from deprecated checkout.liquid customizations cleanly on Shopify's supported stack." },
      { title: "Unified DTC & B2B", detail: "Serve direct consumers and wholesale accounts without maintaining disconnected websites." },
      { title: "Operational Clarity", detail: "Standardize tagging, order routing, and international market rules." }
    ],
    process: [
      { step: "01", title: "Plus Capabilities & Architecture Review", description: "Audit your current plan, checkout requirements, B2B logic, and existing integrations." },
      { step: "02", title: "Technical Implementation Plan", description: "Select native Checkout Extensibility, Flow, or vetted Plus app components matching your scope." },
      { step: "03", title: "Sandbox & Staging Build", description: "Configure B2B catalogs, checkout extensions, and theme adaptations in staging." },
      { step: "04", title: "Integration & End-to-End QA", description: "Verify tax calculations, wholesale logins, order sync, and payment behavior." },
      { step: "05", title: "Controlled Rollout", description: "Deploy changes smoothly with post-rollout verification across active markets." }
    ],
    visualType: "dev-plus",
    visualCaption: "Example Shopify Plus Checkout Extensibility & B2B catalog architecture overview.",
    limitationsNote:
      "We implement only officially supported Shopify Plus features, Checkout Extensibility configurations, and vetted integrations. Complex custom private app backends outside Liquid/theme/integration scope are assessed individually.",
    faqs: [
      {
        q: "Can you migrate legacy checkout.liquid customizations to Checkout Extensibility?",
        a: "Yes. We audit what your existing checkout.liquid code handles (custom fields, messaging, styling, or scripts) and map supported functionality to Checkout Extensibility and Shopify Functions."
      },
      {
        q: "Does Shopify Plus support B2B wholesale pricing natively?",
        a: "Yes. Shopify Plus includes native B2B tools for company locations, custom catalogs, quantity rules, and net payment terms, which we configure around your product structure."
      },
      {
        q: "Do you help plan upgrades from Advanced Shopify to Shopify Plus?",
        a: "Yes, we handle the technical transition tasks including checkout updates, market configuration, and staging QA."
      }
    ],
    relatedServices: [
      { title: "Shopify Store Development", path: "/shopify-development", description: "Browse all storefront engineering services.", badge: "Overview" },
      { title: "App Configuration & Integrations", path: "/services/apps", description: "Connect third-party tools cleanly to your store.", badge: "Integrations" },
      { title: "Shopify Migration Services", path: "/shopify-migration", description: "Replatform established stores cleanly onto Shopify Plus.", badge: "Migration" }
    ]
  },

  "apps": {
    id: "apps",
    slug: "apps",
    path: "/services/apps",
    categoryId: "development",
    categoryName: "Shopify Store Development",
    categoryPath: "/shopify-development",
    isMigration: false,
    seoTitle: "Shopify App Configuration & Integrations | Sheun Hub",
    metaDescription:
      "Clean Shopify app setup, theme embed styling, compatibility verification, and data flow testing for reviews, subscriptions, search, and retention apps.",
    keywords:
      "Shopify app configuration, Shopify app integration, Klaviyo Recharge Judge.me setup, Shopify integrations, Sheun Hub",
    title: "App Configuration & Integrations",
    h1: "Shopify App Configuration That Works Smoothly With Your Theme.",
    subtitle:
      "Install and configure essential e-commerce applications without broken theme styling, conflicting scripts, or confused customer workflows. From reviews and subscriptions to email retention and search filtering, every widget is tested and styled natively.",
    primaryCta: "Discuss App Integration",
    problemHeadline: "Why Unconfigured Apps Create Storefront Friction",
    problemSummary:
      "Installing an app from the Shopify App Store takes one click, but leaving default widgets untouched often breaks typography, slows down product pages, or creates broken handoffs between subscriptions, loyalty points, and cart drawers.",
    problemPoints: [
      "Default app widgets clashing with store fonts, button radii, and color systems.",
      "Multiple review, popup, or upsell scripts competing inside the same theme hooks.",
      "Unverified webhooks or sync rules failing to pass tags and order attributes cleanly.",
      "Unused app embeds lingering in theme.liquid long after trials expire."
    ],
    solutionHeadline: "Theme-Aligned App Setup & Data Verification",
    solutionSummary:
      "Sheun Hub evaluates app compatibility, configures workflows inside supported public Shopify apps (such as Klaviyo, Judge.me, Loox, Recharge, UpPromote, or Shopify Search & Discovery), styles widgets to blend natively into your theme, and validates end-to-end data flow.",
    includedSummary: [
      "Compatibility assessment before installing third-party Shopify apps",
      "App configuration (subscriptions, reviews, search/filters, loyalty, email sync)",
      "Custom CSS styling so app widgets match your storefront design",
      "Theme App Embed placement using OS 2.0 standards",
      "Testing cart, customer portal, and webhook event triggers",
      "Cleanup of conflicting or redundant legacy app snippets"
    ],
    deliverables: [
      { title: "App Selection & Compatibility Check", detail: "Verifying the app matches your theme version and avoids redundant overlap." },
      { title: "Native Theme Styling", detail: "Adjusting widget fonts, spacing, and contrast to match your storefront seamlessly." },
      { title: "Workflow & Rule Configuration", detail: "Setting up subscription intervals, loyalty tiers, review request timing, or filter rules." },
      { title: "Script & Performance Hygiene", detail: "Using OS 2.0 App Embeds cleanly and verifying mobile interaction responsiveness." },
      { title: "End-to-End Flow Testing", detail: "Confirming events, customer tags, and cart drawer behavior work together properly." },
      { title: "Admin Usage Walkthrough", detail: "Clear notes so your team can manage rules and templates confidently." }
    ],
    benefits: [
      { title: "Cohesive Brand Experience", detail: "Customers interact with native-feeling widgets rather than mismatched third-party boxes." },
      { title: "Fewer Script Conflicts", detail: "Orderly theme integration prevents cart drawer locks and broken variant selectors." },
      { title: "Verified Event Triggers", detail: "Test sessions confirm that customer and order data routes where expected." }
    ],
    process: [
      { step: "01", title: "Integration Requirement Review", description: "Map your goals for reviews, subscriptions, search, or CRM/email connectivity." },
      { step: "02", title: "Staging Backup & Compatibility Audit", description: "Inspect current installed apps and back up the active theme before changes." },
      { step: "03", title: "Installation & Workflow Setup", description: "Configure app triggers, automation timing, and Shopify data mapping." },
      { step: "04", title: "CSS Styling & Theme Placement", description: "Integrate blocks cleanly via OS 2.0 App Embeds and align visual styling." },
      { step: "05", title: "Integration QA & Handover", description: "Run full mobile/desktop test flows and share admin documentation." }
    ],
    visualType: "dev-apps",
    visualCaption: "Example Shopify App Embed & Storefront Data Flow diagram.",
    faqs: [
      {
        q: "Do you build custom private apps from scratch or configure existing apps?",
        a: "This service focuses on evaluating, integrating, configuring, and styling existing Shopify ecosystem apps and standard webhooks cleanly. Custom storefront logic inside your theme is handled via Custom Liquid Development."
      },
      {
        q: "Can you style third-party review or subscription widgets to match my brand?",
        a: "Yes. Where the app permits custom CSS or Theme App Block controls, we align fonts, spacing, and accent colors cleanly with your theme."
      },
      {
        q: "What if two apps are conflicting inside my cart drawer?",
        a: "We investigate how both scripts hook into the cart DOM and either configure clean initialization order or recommend our App Conflict Resolution service."
      }
    ],
    relatedServices: [
      { title: "Shopify Store Development", path: "/shopify-development", description: "Browse all Shopify build and integration services.", badge: "Overview" },
      { title: "App Conflict Resolution", path: "/services/app-conflicts", description: "Fix overlapping scripts breaking live storefront features.", badge: "Maintenance" },
      { title: "Email & SMS Marketing", path: "/services/email-marketing", description: "Deep Klaviyo retention flow configuration.", badge: "Retention" }
    ]
  },

  // CATEGORY 3: SHOPIFY MAINTENANCE & TECHNICAL SUPPORT (4 INDIVIDUAL PAGES)
  "bug": {
    id: "bug",
    slug: "bug",
    path: "/services/bug",
    categoryId: "maintenance",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    isMigration: false,
    seoTitle: "Shopify Bug Fixing Service | Liquid, CSS & Cart Fixes | Sheun Hub",
    metaDescription:
      "Fix broken Shopify layouts, Liquid errors, malfunctioning Add to Cart buttons, mobile display glitches, and checkout issues cleanly on a staging theme.",
    keywords:
      "Shopify bug fixing, fix Shopify error, Shopify Liquid error, broken Shopify cart button, Shopify mobile layout fix, Sheun Hub",
    title: "Shopify Bug Fixing",
    h1: "Shopify Bug Fixing for Broken Layouts, Liquid Errors, and Cart Issues.",
    subtitle:
      "Investigate and resolve technical Shopify problems cleanly without disrupting live shoppers. From broken Add to Cart buttons and Liquid syntax errors to overlapping mobile menus, Sheun Hub isolates root causes on a safe staging theme.",
    primaryCta: "Report a Shopify Bug",
    problemHeadline: "Technical Bugs Cost Trust and Lost Sales",
    problemSummary:
      "A broken variant selector, unresponsive cart drawer, Liquid error string visible to customers, or distorted mobile layout prevents ready buyers from checking out. Trying unverified quick fixes directly on a live theme risks compounding the damage.",
    problemPoints: [
      "Broken storefront layouts, overlapping headers, or horizontal scroll overflow on mobile.",
      "Liquid syntax errors or missing snippet references appearing directly in storefront templates.",
      "Add to Cart buttons, quantity steppers, or cart drawers failing to update reliably.",
      "Theme updates or third-party scripts breaking product galleries or checkout redirects."
    ],
    solutionHeadline: "Targeted Diagnosis & Staging-Tested Fixes",
    solutionSummary:
      "Sheun Hub inspects your storefront behavior, browser console logs, and Liquid theme architecture to identify why the failure occurs. Every fix is implemented inside an unpublished backup theme, tested across devices, and published cleanly.",
    includedSummary: [
      "Investigation of Liquid template errors and broken sections",
      "Resolution of Add to Cart, variant picker, and cart drawer issues",
      "CSS layout and mobile viewport repair across iOS, Android, and desktop",
      "Troubleshooting theme-related checkout handoff problems",
      "Clean, documented edits applied safely on a duplicate theme first"
    ],
    deliverables: [
      { title: "Root-Cause Technical Report", detail: "Clear explanation of what triggered the bug across Liquid, CSS, JavaScript, or app scripts." },
      { title: "Staged Bug Repair", detail: "Clean code resolution built inside a duplicated backup theme so live shoppers are unaffected." },
      { title: "Cross-Browser & Mobile Verification", detail: "Testing the fixed workflow across Chrome, Safari, and mobile touchscreens." },
      { title: "Safe Live Publishing", detail: "Deploying the tested fix cleanly with a rollback theme preserved in your admin." }
    ],
    benefits: [
      { title: "Zero Blind Guessing", detail: "We diagnose root causes rather than applying fragile CSS patches that break elsewhere." },
      { title: "Safe Live Operations", detail: "Staging workflows protect active checkout sessions while fixes are developed and tested." },
      { title: "Transparent Quoting", detail: "Receive a clear scope and quote after initial issue assessment." }
    ],
    process: [
      { step: "01", title: "Bug Report & Store Access", description: "Describe the error and approve scoped Shopify Collaborator access to Themes." },
      { step: "02", title: "Diagnostic Investigation", description: "Reproduce the bug and trace exact Liquid, JS, CSS, or app script failures." },
      { step: "03", title: "Scope Confirmation", description: "Confirm the root cause and agreed fix scope before modifying production code." },
      { step: "04", title: "Duplicate Theme Fix & QA", description: "Implement and test the repair across mobile and desktop viewports." },
      { step: "05", title: "Live Deployment & Check", description: "Publish the verified theme and confirm live functionality." }
    ],
    visualType: "maint-bug",
    visualCaption: "Example duplicate-theme diagnostic workflow for resolving Shopify Liquid and layout bugs.",
    faqs: [
      {
        q: "Do you offer 24/7 emergency guarantees?",
        a: "No. We do not claim 24/7 staffing or guaranteed instant SLAs. Instead, we provide responsive business-hour triage, honest diagnostics, and clear turnaround estimates once we inspect the issue."
      },
      {
        q: "Can you fix bugs caused by an automated theme update?",
        a: "Yes. We compare your customized theme sections against the updated theme files to restore broken styling or features safely."
      },
      {
        q: "What if the bug is inside Shopify's hosted checkout servers or a third-party app backend?",
        a: "If the issue originates outside theme code (such as an app's remote API or a payment gateway outage), we identify that clearly during diagnosis and advise on the right support escalation."
      }
    ],
    relatedServices: [
      { title: "Maintenance & Technical Support", path: "/shopify-maintenance", description: "Explore all Shopify troubleshooting and care options.", badge: "Overview" },
      { title: "Theme & Layout Troubleshooting", path: "/services/theme-troubleshooting", description: "Resolve CSS grid issues and mobile styling breaks.", badge: "Maintenance" },
      { title: "App Conflict Resolution", path: "/services/app-conflicts", description: "Resolve overlapping third-party JavaScript embeds.", badge: "Maintenance" }
    ]
  },

  "theme-troubleshooting": {
    id: "theme-troubleshooting",
    slug: "theme-troubleshooting",
    path: "/services/theme-troubleshooting",
    categoryId: "maintenance",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    isMigration: false,
    seoTitle: "Shopify Theme & Layout Troubleshooting | Responsive Fixes | Sheun Hub",
    metaDescription:
      "Fix Shopify theme styling issues, broken OS 2.0 sections, overlapping mobile navigation, typography glitches, and responsive grid problems cleanly.",
    keywords:
      "Shopify theme troubleshooting, Shopify layout fix, broken Shopify section, Shopify mobile display fix, Liquid CSS fix, Sheun Hub",
    title: "Theme & Layout Troubleshooting",
    h1: "Shopify Theme & Layout Troubleshooting Across All Screen Sizes.",
    subtitle:
      "Resolve broken Shopify sections, misaligned product grids, mobile horizontal overflow, typography bugs, and Theme Editor errors cleanly without rebuilding your entire store.",
    primaryCta: "Request Theme Troubleshooting",
    problemHeadline: "When Theme Edits Disrupt Responsive Design",
    problemSummary:
      "Theme customizations, custom font imports, or partial edits copied from tutorials frequently leave desktop and mobile layouts out of sync. Broken header heights, clipped product images, and non-responsive sections undermine trust on mobile devices where most shoppers browse.",
    problemPoints: [
      "Header bars covering hero headlines or mobile menus failing to close properly.",
      "Product cards shifting heights unevenly across collection grids.",
      "Theme Editor JSON schema errors preventing merchants from saving new blocks.",
      "Custom CSS overrides conflicting with dark/light contrast or button states."
    ],
    solutionHeadline: "Clean Theme Audit & Structured CSS/Liquid Repair",
    solutionSummary:
      "Sheun Hub inspects your theme templates, stylesheets, and section JSON schemas to correct layout alignment, responsive breakpoints, image aspect ratios, and Theme Customizer stability while keeping your brand look consistent.",
    includedSummary: [
      "Header, mega menu, and mobile drawer layout troubleshooting",
      "Collection grid alignment and product card aspect-ratio standardization",
      "Section schema debugging so Theme Editor controls work cleanly",
      "Mobile overflow, sticky bar overlap, and tap-target sizing fixes",
      "Clean stylesheet refactoring inside a duplicated staging theme"
    ],
    deliverables: [
      { title: "Layout & Breakpoint Audit", detail: "Inspecting mobile, tablet, and desktop rendering across key storefront templates." },
      { title: "Section Schema & Template Fix", detail: "Repairing malformed JSON templates or broken Liquid section blocks." },
      { title: "Responsive CSS Alignment", detail: "Eliminating horizontal scrollbars, clipped elements, and overlapping sticky widgets." },
      { title: "Customizer Verification", detail: "Confirming merchant-editable blocks save cleanly in the Shopify Theme Editor." }
    ],
    benefits: [
      { title: "Polished Mobile Browsing", detail: "Shoppers see clean product grids and clear buttons on every phone screen size." },
      { title: "Predictable Theme Editor", detail: "Marketing teams can update sections again without encountering save errors." }
    ],
    process: [
      { step: "01", title: "Visual & Template Review", description: "Document affected pages, viewports, and Theme Editor behaviors." },
      { step: "02", title: "Theme Staging Clone", description: "Create a clean backup duplicate theme prior to code inspection." },
      { step: "03", title: "CSS & Liquid Corrections", description: "Refactor broken markup, media queries, and section schemas." },
      { step: "04", title: "Multi-Viewport QA", description: "Verify visual consistency across common mobile, tablet, and desktop widths." },
      { step: "05", title: "Publish & Backup Safety", description: "Publish verified updates while keeping the prior backup archived." }
    ],
    visualType: "maint-theme",
    visualCaption: "Example responsive viewport inspection correcting mobile grid overflow and header clearance.",
    faqs: [
      {
        q: "Can you fix layout issues introduced when a previous freelancer edited our theme?",
        a: "Yes. We review theme file modifications, isolate conflicting CSS or markup edits, and clean up the layout safely on a staging copy."
      },
      {
        q: "Will fixing theme layout issues change our branding?",
        a: "No. Our goal is to restore or stabilize your intended visual design cleanly across devices."
      }
    ],
    relatedServices: [
      { title: "Maintenance & Technical Support", path: "/shopify-maintenance", description: "All technical support services.", badge: "Overview" },
      { title: "Shopify Bug Fixing", path: "/services/bug", description: "Resolve Liquid errors and broken checkout/cart interactions.", badge: "Bug Fixes" },
      { title: "Conversion Rate Optimization", path: "/services/cro", description: "Improve storefront usability beyond technical layout repair.", badge: "Optimization" }
    ]
  },

  "app-conflicts": {
    id: "app-conflicts",
    slug: "app-conflicts",
    path: "/services/app-conflicts",
    categoryId: "maintenance",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    isMigration: false,
    seoTitle: "Shopify App Conflict Resolution | Script & Theme Fixes | Sheun Hub",
    metaDescription:
      "Resolve conflicting Shopify app scripts, duplicate widgets, broken cart drawers, and leftover uninstalled app code slowing or breaking your storefront.",
    keywords:
      "Shopify app conflict resolution, Shopify app breaking theme, remove leftover app code Shopify, cart drawer app conflict, Sheun Hub",
    title: "App Conflict Resolution",
    h1: "Shopify App Conflict Resolution & Orphaned Script Cleanup.",
    subtitle:
      "Stop third-party apps from hijacking your cart drawer, duplicating review badges, or leaving error-prone code behind after uninstallation.",
    primaryCta: "Resolve an App Conflict",
    problemHeadline: "When Apps Collide Inside Your Storefront",
    problemSummary:
      "Adding upsell drawers, currency switchers, bundle builders, and tracking apps over time often creates silent JavaScript race conditions. Even after uninstalling an app through the Shopify Admin, apps built on older ScriptTag or theme-edit patterns leave orphaned snippets behind inside theme.liquid that still throw errors or break checkout.",
    problemPoints: [
      "Two apps modifying the same Add to Cart form or cart drawer event listener simultaneously.",
      "404 JavaScript console errors from deleted apps still referenced in theme.liquid.",
      "Double discount bars, duplicated review stars, or broken product option selectors.",
      "Page performance degradation caused by redundant app embeds running on every route."
    ],
    solutionHeadline: "Orderly Script Isolation & Theme Cleanup",
    solutionSummary:
      "Sheun Hub audits active App Embeds, theme.liquid injections, and network console requests to trace exactly which scripts conflict, safely prunes leftover code from uninstalled apps, and aligns remaining integrations cleanly.",
    includedSummary: [
      "Browser console & theme.liquid script injection audit",
      "Safe removal of orphaned snippets from uninstalled Shopify apps",
      "Cart drawer, upsell, and variant event listener conflict resolution",
      "Consolidating overlapping app functionality where practical",
      "Staging verification ensuring active apps keep reporting accurately"
    ],
    deliverables: [
      { title: "Script & Embed Inventory", detail: "Full map of every active App Embed and legacy snippet injecting scripts into your store." },
      { title: "Orphaned Code Removal", detail: "Cleaning dead files and broken theme.liquid includes left behind by deleted apps." },
      { title: "Compatibility & DOM Fix", detail: "Resolving JavaScript event collisions affecting variants, upsells, and cart updates." },
      { title: "Before/After Console Check", detail: "Confirming resolved console errors and proper app operation across devices." }
    ],
    benefits: [
      { title: "Stable Cart & Product Interactions", detail: "Shoppers can add variants and open cart drawers without race conditions." },
      { title: "Cleaner Theme Codebase", detail: "Removes years of accumulated uninstalled app fragments cleanly." }
    ],
    process: [
      { step: "01", title: "Console & Installed App Audit", description: "Inspect browser errors, network script calls, and installed Shopify apps." },
      { step: "02", title: "Duplicate Theme Isolation", description: "Test toggling embeds and isolating conflicting snippets on a safe backup theme." },
      { step: "03", title: "Code Cleanup & Event Alignment", description: "Remove dead snippets and fix JavaScript initialization or CSS overlap." },
      { step: "04", title: "App Functionality QA", description: "Verify that all active apps (analytics, reviews, upsells, cart) work properly." },
      { step: "05", title: "Live Deployment", description: "Publish the cleaned theme and confirm clean storefront console behavior." }
    ],
    visualType: "maint-conflicts",
    visualCaption: "Example script audit isolating conflicting cart hooks and orphaned uninstalled app includes.",
    faqs: [
      {
        q: "Does uninstalling an app in Shopify Admin always remove its code?",
        a: "No. While modern Theme App Extensions clean up automatically on uninstall, many older apps edited theme.liquid or uploaded snippet files that stay in your theme permanently until manually removed."
      },
      {
        q: "Will removing orphaned code delete my historical app data?",
        a: "No, cleaning up unused theme snippets only removes dead storefront references to apps you have already uninstalled."
      }
    ],
    relatedServices: [
      { title: "Maintenance & Technical Support", path: "/shopify-maintenance", description: "Overview of Shopify technical support.", badge: "Overview" },
      { title: "App Configuration & Integrations", path: "/services/apps", description: "Set up new Shopify apps cleanly from day one.", badge: "Development" },
      { title: "Shopify Speed Optimization", path: "/services/speed", description: "Optimize script loading and Core Web Vitals.", badge: "Performance" }
    ]
  },

  "technical-support": {
    id: "technical-support",
    slug: "technical-support",
    path: "/services/technical-support",
    categoryId: "maintenance",
    categoryName: "Shopify Maintenance & Technical Support",
    categoryPath: "/shopify-maintenance",
    isMigration: false,
    seoTitle: "Shopify Technical Store Support & Ongoing Maintenance | Sheun Hub",
    metaDescription:
      "Dependable Shopify technical support and structured store maintenance for international merchants. Theme updates, seasonal storefront updates, and technical QA.",
    keywords:
      "Shopify technical support, Shopify store maintenance, ongoing Shopify support, Shopify theme updates, Sheun Hub",
    title: "Technical Store Support & Maintenance",
    h1: "Structured Technical Store Support & Ongoing Shopify Maintenance.",
    subtitle:
      "Have a dependable Shopify specialist available for ongoing theme updates, new section deployments, periodic storefront QA checks, and technical troubleshooting as your business grows.",
    primaryCta: "Enquire About Technical Support",
    problemHeadline: "The Risk of Unmaintained Storefronts",
    problemSummary:
      "Merchandising teams regularly launch new collections, adjust shipping thresholds, test new apps, and update theme versions. Without consistent technical oversight, small layout compromises, outdated third-party scripts, and unreviewed changes accumulate over time.",
    problemPoints: [
      "Theme updates skipped out of fear of breaking custom storefront modifications.",
      "Promotional landing pages or banner swaps introducing layout issues before launches.",
      "Lack of a trusted technical point of contact when Shopify admin warnings or deprecations appear.",
      "No systematic pre-launch QA before seasonal traffic peaks."
    ],
    solutionHeadline: "Practical Technical Partnership & Scheduled Maintenance",
    solutionSummary:
      "Sheun Hub offers structured technical store support and ongoing maintenance arrangements (where available) covering controlled theme updates, periodic health inspections, seasonal section updates, and priority scoping for technical adjustments.",
    includedSummary: [
      "Controlled Shopify theme version reviews and customization porting",
      "Periodic storefront health checks (mobile UX, links, cart flow, console errors)",
      "Seasonal landing section updates and promotional banner integration",
      "New Shopify admin feature and deprecation transition support",
      "Direct communication without generic support queues"
    ],
    deliverables: [
      { title: "Theme Backup & Update Management", detail: "Testing theme releases safely in staging before merging active customizations." },
      { title: "Periodic Technical Storefront Checks", detail: "Reviewing key product, collection, search, and cart workflows for regressions." },
      { title: "Small Feature & Layout Tweaks", detail: "Implementing scoped Liquid, CSS, and navigation adjustments cleanly." },
      { title: "Deprecation & Compliance Guidance", detail: "Keeping scripts, Web Pixels, and checkout settings aligned with platform changes." }
    ],
    benefits: [
      { title: "Predictable Store Stability", detail: "Keep theme code healthy as your merchandising and app stack evolves." },
      { title: "Direct Technical Continuity", detail: "Work with a developer who already understands your store's theme architecture." }
    ],
    process: [
      { step: "01", title: "Storefront Baseline Audit", description: "Document your current theme version, custom code edits, and active integrations." },
      { step: "02", title: "Support Cadence Agreement", description: "Define one-off support scope or ongoing monthly maintenance availability." },
      { step: "03", title: "Staged Implementation", description: "Execute updates, theme merges, and fixes safely inside duplicate themes." },
      { step: "04", title: "Pre-Publish Verification", description: "Verify desktop and mobile layouts, forms, and checkout handoffs." },
      { step: "05", title: "Summary Notes", description: "Provide clear changelog notes for every published theme update." }
    ],
    visualType: "maint-support",
    visualCaption: "Example Shopify maintenance lifecycle covering staging backups, updates, and QA.",
    faqs: [
      {
        q: "How are ongoing maintenance engagements structured?",
        a: "Maintenance is scoped clearly around agreed hours or monthly deliverables depending on your store's complexity and current availability. We never force unneeded retainers."
      },
      {
        q: "Can we request single technical support sessions without a monthly plan?",
        a: "Yes. Single-scope support requests and targeted bug fixes are available anytime based on project scheduling."
      }
    ],
    relatedServices: [
      { title: "Shopify Maintenance Overview", path: "/shopify-maintenance", description: "Explore all maintenance and troubleshooting options.", badge: "Overview" },
      { title: "Shopify Bug Fixing", path: "/services/bug", description: "Resolve immediate Liquid, cart, or CSS errors.", badge: "Bug Fixing" },
      { title: "Shopify Speed Optimization", path: "/services/speed", description: "Audit and optimize store loading performance.", badge: "Optimization" }
    ]
  },

  // CATEGORY 4: SHOPIFY GROWTH & OPTIMIZATION (3 INDIVIDUAL PAGES)
  "seo": {
    id: "seo",
    slug: "seo",
    path: "/services/seo",
    categoryId: "optimization",
    categoryName: "Shopify Growth & Optimization",
    categoryPath: "/shopify-optimization",
    isMigration: false,
    seoTitle: "Shopify SEO Optimization Services | Technical & On-Page | Sheun Hub",
    metaDescription:
      "Technical Shopify SEO optimization by Sheun Hub. Improve collection architecture, metadata, heading structure, JSON-LD schema, canonicals, and Search Console health.",
    keywords:
      "Shopify SEO services, Shopify SEO optimization, technical Shopify SEO, Shopify product SEO, collection page SEO, JSON-LD Shopify, Sheun Hub",
    title: "Shopify SEO Optimization",
    h1: "Technical & On-Page Shopify SEO Built for Search Discoverability.",
    subtitle:
      "Address Shopify's core technical SEO pitfalls directly inside your Liquid theme and catalog architecture: metadata clarity, heading hierarchy, collection structure, structured data, canonicals, and Search Console hygiene.",
    primaryCta: "Request a Shopify SEO Assessment",
    problemHeadline: "Common Technical SEO Gaps in Shopify Themes",
    problemSummary:
      "Even well-designed Shopify stores lose organic visibility due to theme-level structural flaws: collection links pointing to non-canonical product URLs, multiple or missing H1 headings, unoptimized pagination/filter parameter URLs, missing Product JSON-LD fields, and unedited default meta descriptions.",
    problemPoints: [
      "Duplicate internal product links (/collections/.../products/...) diluting canonical clarity.",
      "Broken heading hierarchies where logos use H1 tags or product titles drop to H2/H3.",
      "Thin collection pages missing descriptive introductory copy and semantic internal links.",
      "Incomplete Product structured data, missing image alt text, or Search Console indexing warnings."
    ],
    solutionHeadline: "Code-Level Technical & On-Page Shopify SEO",
    solutionSummary:
      "Sheun Hub audits your theme templates, collection hierarchy, and Search Console telemetry, then implements technical fixes directly in Liquid alongside clear on-page metadata, heading improvements, and structured schema.",
    includedSummary: [
      "Technical Shopify theme & crawlability audit",
      "Product and collection page title, meta description, and handle optimization",
      "Proper H1, H2, and H3 heading structure across homepage, collections, and products",
      "Descriptive image alt text guidelines and template updates",
      "Internal linking improvements across collections, products, and articles",
      "JSON-LD Schema.org implementation (Organization, WebSite, Product, BreadcrumbList where supported)",
      "Canonical tag alignment, redirect checks, XML sitemap & Search Console monitoring"
    ],
    deliverables: [
      { title: "Technical SEO & Indexability Audit", detail: "Inspecting robots.txt rules, canonical tags, filter parameter indexing, and sitemap cleanliness." },
      { title: "Liquid Heading & Canonical Fixes", detail: "Correcting theme template headings and internal collection-to-product URL output." },
      { title: "Collection & Product Metadata", detail: "Refining titles and meta descriptions aligned with each page's realistic search intent." },
      { title: "Structured Data (JSON-LD)", detail: "Implementing clean Schema.org markup for products, pricing, availability, and breadcrumbs." },
      { title: "Internal Link & Redirect Cleanup", detail: "Identifying broken internal links (404s) and aligning clean 301 redirect rules." },
      { title: "Google Search Console Verification", detail: "Checking sitemap submission, indexing status, and delivering post-implementation notes." }
    ],
    benefits: [
      { title: "Clean Search Engine Understanding", detail: "Structured headings and schema help crawlers interpret your catalog accurately." },
      { title: "Direct Theme Execution", detail: "Technical fixes are written directly in Liquid rather than left as unanswered audit PDFs." },
      { title: "Honest Technical Approach", detail: "Focuses on durable search fundamentals rather than risky shortcuts or fabricated promises." }
    ],
    process: [
      { step: "01", title: "Crawl & Search Console Inspection", description: "Audit existing indexing behavior, template structure, and current product/collection metadata." },
      { step: "02", title: "Intent & Architecture Mapping", description: "Align core collections and product pages with clear, non-competing keyword themes." },
      { step: "03", title: "Liquid & Technical SEO Fixes", description: "Update headings, canonical outputs, internal links, and JSON-LD schema on staging." },
      { step: "04", title: "On-Page Metadata & Alt Refinement", description: "Apply optimized titles, descriptions, and image accessibility/SEO attributes." },
      { step: "05", title: "Launch Check & Search Console Sync", description: "Publish updates, validate rich snippet syntax, and verify XML sitemap indexing." }
    ],
    visualType: "opt-seo",
    visualCaption: "Example Shopify Product JSON-LD structured data and search snippet preview.",
    limitationsNote:
      "Search engine rankings depend on many external factors including competition, domain authority, product demand, and off-page links. We do not promise guaranteed #1 rankings or fixed traffic percentages.",
    faqs: [
      {
        q: "How is this different from your 48-Hour Shopify SEO Sprint?",
        a: "The 48-Hour SEO Sprint focuses rapidly on high-priority technical errors and foundational metadata. Full Shopify SEO Optimization allows deeper collection architecture refinement, catalog-wide metadata work, and custom structured data templates."
      },
      {
        q: "Do you sell backlinks or automated link packages?",
        a: "No. Sheun Hub focuses exclusively on clean technical Shopify SEO, site architecture, on-page clarity, and structured data."
      },
      {
        q: "Can SEO changes affect how our store looks visually?",
        a: "Most technical improvements (canonicals, schema, meta tags, alt attributes) happen behind the scenes. Any heading or collection copy additions are styled carefully to match your theme."
      }
    ],
    relatedServices: [
      { title: "Shopify Growth & Optimization", path: "/shopify-optimization", description: "Explore SEO, speed, and CRO services together.", badge: "Overview" },
      { title: "48-Hour Shopify SEO Sprint", path: "/shopify-seo-sprint", description: "Rapid technical SEO sprint option for Shopify stores.", badge: "Sprint" },
      { title: "Shopify Migration Services", path: "/shopify-migration", description: "Protecting SEO foundations during platform moves.", badge: "Migration" },
      { title: "Shopify SEO Guide", path: "/shopify-seo-guide", description: "Read our comprehensive technical Shopify SEO primer.", badge: "Guide" }
    ]
  },

  "speed": {
    id: "speed",
    slug: "speed",
    path: "/services/speed",
    categoryId: "optimization",
    categoryName: "Shopify Growth & Optimization",
    categoryPath: "/shopify-optimization",
    isMigration: false,
    seoTitle: "Shopify Speed Optimization Service | Core Web Vitals | Sheun Hub",
    metaDescription:
      "Practical Shopify speed optimization by Sheun Hub. Performance assessment, image compression, script pruning, Liquid cleanup, and mobile Core Web Vitals improvements.",
    keywords:
      "Shopify speed optimization, improve Shopify site speed, Core Web Vitals Shopify, Shopify pagespeed optimization, mobile speed Shopify, Sheun Hub",
    title: "Shopify Speed Optimization",
    h1: "Shopify Speed Optimization for Faster Mobile Browsing & Clean Theme Code.",
    subtitle:
      "Eliminate sluggish mobile render delays caused by oversized hero images, unpruned app snippets, and blocking theme scripts through careful technical performance engineering.",
    primaryCta: "Request a Speed Assessment",
    problemHeadline: "Why Slow Mobile Stores Lose Potential Buyers",
    problemSummary:
      "Shoppers visiting from mobile ads expect product pages to appear promptly. Heavy PNG photography, lazy-loading misapplied to above-the-fold hero images, leftover JavaScript from deleted apps, and unoptimized font loading stall rendering and degrade mobile usability.",
    problemPoints: [
      "Oversized uncompressed banner or product images inflating Largest Contentful Paint (LCP).",
      "Third-party app embeds blocking initial document parsing before shoppers see products.",
      "Orphaned scripts from uninstalled apps continuing to download across every page.",
      "Uncontrolled font swaps or missing media dimensions causing layout shifts (CLS)."
    ],
    solutionHeadline: "Manual Code & Asset Performance Engineering",
    solutionSummary:
      "Instead of installing misleading 'speed booster' apps that add even more JavaScript, Sheun Hub inspects your theme waterfall directly: optimizing image sizing and WebP/lazy-loading attributes, removing dead app code, deferring non-critical scripts safely, and documenting measurable Core Web Vitals behavior.",
    includedSummary: [
      "Performance baseline assessment (Lighthouse, Core Web Vitals, waterfall inspection)",
      "Responsive image optimization, format cleanup, and proper above-the-fold eager loading",
      "Theme Liquid, CSS, and JavaScript bottleneck review",
      "App and third-party tracking script assessment with safe deferral where supported",
      "Removal of unnecessary or leftover code from deleted apps",
      "Dedicated mobile performance verification"
    ],
    deliverables: [
      { title: "Performance Waterfall Audit", detail: "Identifying exact scripts, images, and theme blocks delaying First and Largest Contentful Paint." },
      { title: "Image & Media Pipeline Tuning", detail: "Enforcing proper srcset dimensions, image compression, and fetchpriority on LCP hero assets." },
      { title: "Unnecessary Code Pruning", detail: "Removing orphaned snippets and unused CSS/JS libraries safely on staging." },
      { title: "Script Loading Strategy", detail: "Deferring non-essential scripts without breaking analytics pixels or cart interactions." },
      { title: "CLS & Font Optimization", detail: "Setting explicit media aspect ratios and font-display rules to reduce visual shifting." },
      { title: "Before & After Assessment Summary", detail: "Clear technical documentation of changes made and remaining third-party app constraints." }
    ],
    benefits: [
      { title: "Smoother Mobile Interaction", detail: "Shoppers reach product galleries, variant selectors, and Add to Cart faster." },
      { title: "No Gimmicky Speed Apps", detail: "Manual Liquid and asset improvements create real savings without adding extra monthly fees." },
      { title: "Visual Integrity Preserved", detail: "Your storefront keeps its intended design and branding while loading cleaner." }
    ],
    process: [
      { step: "01", title: "Performance Assessment", description: "Measure Core Web Vitals (LCP, INP, CLS) across homepage, collection, and product templates." },
      { step: "02", title: "Theme & App Script Audit", description: "Map third-party embeds, font files, image weights, and Liquid rendering loops." },
      { step: "03", title: "Staging Optimization", description: "Compress/resize media references, clean dead code, and tune script loading attributes." },
      { step: "04", title: "Functionality & Visual QA", description: "Verify every button, variant picker, popup, and cart drawer still operates smoothly." },
      { step: "05", title: "Deploy & Benchmark Summary", description: "Publish verified updates and provide honest post-work performance notes." }
    ],
    visualType: "opt-speed",
    visualCaption: "Example asset waterfall optimization separating critical LCP media from deferred scripts.",
    limitationsNote:
      "Final Lighthouse scores depend in part on external tracking pixels, chat widgets, and essential third-party marketing apps you choose to keep active. We never use fake score-spoofing scripts.",
    faqs: [
      {
        q: "Do you guarantee a 99/100 mobile Lighthouse score?",
        a: "No honest engineer promises a specific score without auditing your active third-party pixels and apps first. Heavy tracking tags (Meta, TikTok, chat widgets) affect browser scores directly; we focus on optimizing everything under theme and asset control for real-world responsiveness."
      },
      {
        q: "Do you use Shopify speed optimization apps?",
        a: "No. Adding another app to 'boost' speed often adds extra JavaScript and only masks load events. We clean theme code and assets directly."
      },
      {
        q: "Will optimization break my visual design?",
        a: "No. Optimization focuses on how assets and scripts load behind the scenes while preserving your visual design."
      }
    ],
    relatedServices: [
      { title: "Shopify Growth & Optimization", path: "/shopify-optimization", description: "Combine speed with SEO and UX improvements.", badge: "Overview" },
      { title: "Shopify Speed Guide", path: "/shopify-speed-optimization", description: "Read our step-by-step Core Web Vitals guide.", badge: "Guide" },
      { title: "App Conflict Resolution", path: "/services/app-conflicts", description: "Clean up broken or redundant third-party app scripts.", badge: "Maintenance" }
    ]
  },

  "cro": {
    id: "cro",
    slug: "cro",
    path: "/services/cro",
    categoryId: "optimization",
    categoryName: "Shopify Growth & Optimization",
    categoryPath: "/shopify-optimization",
    isMigration: false,
    seoTitle: "Shopify Conversion Rate Optimization (CRO) | UX Audits | Sheun Hub",
    metaDescription:
      "Evidence-based Shopify CRO by Sheun Hub. Product page analysis, mobile UX review, trust placement, cart journey improvements, and actionable UI updates.",
    keywords:
      "Shopify conversion rate optimization, Shopify CRO service, ecommerce UX audit, product page optimization Shopify, Sheun Hub",
    title: "Conversion Rate Optimization (CRO)",
    h1: "Evidence-Based Shopify Conversion Rate Optimization (CRO).",
    subtitle:
      "Uncover where shoppers hesitate or drop off across your navigation, product pages, cart drawer, and checkout path, then implement practical UI and UX refinements grounded in customer usability.",
    primaryCta: "Request a CRO Assessment",
    problemHeadline: "Why Traffic Alone Rarely Fixes Low Store Sales",
    problemSummary:
      "Sending paid or organic visitors onto product pages with unclear shipping info, buried Add to Cart controls, confusing variant pickers, or cluttered mobile navigation wastes acquisition budgets. Arbitrary cosmetic tweaks rarely solve usability friction.",
    problemPoints: [
      "Key product benefits, sizing clarity, and shipping expectations hidden below the fold.",
      "Weak visual hierarchy making Add to Cart and price controls compete with distractions.",
      "Navigation menus that confuse shoppers browsing multi-category catalogs on mobile.",
      "Surprise shipping fees or clunky cart drawers causing avoidable checkout abandonment."
    ],
    solutionHeadline: "Usability Audits & Practical UI Implementation",
    solutionSummary:
      "Sheun Hub evaluates your store's full buying journey using heuristic UX analysis and behavior tracking tools (such as Microsoft Clarity where enabled). We deliver prioritized, evidence-based recommendations and implement approved Liquid/UI improvements cleanly inside your theme.",
    includedSummary: [
      "Detailed product page clarity and above-the-fold layout analysis",
      "Collection navigation, search, and category discovery UX review",
      "Placement and clarity of legitimate trust elements (policies, shipping, payment options)",
      "Mobile usability review (thumb reach, sticky CTA behavior, gallery controls)",
      "Cart drawer and checkout handoff friction review",
      "Prioritized, evidence-based recommendations and theme implementation options"
    ],
    deliverables: [
      { title: "Full Funnel Heuristic UX Audit", detail: "Reviewing homepage, collection filters, PDPs, cart drawer, and checkout continuity." },
      { title: "Behavior Tracking Setup", detail: "Configuring privacy-respecting heatmap/session tools (e.g., Microsoft Clarity) when requested." },
      { title: "Product Page Improvement Plan", detail: "Restructuring variant selectors, information accordions, trust cues, and CTA clarity." },
      { title: "Mobile Experience Refinements", detail: "Addressing tap targets, text legibility, and sticky Add to Cart ergonomics." },
      { title: "Cart & Shipping Transparency Review", detail: "Making shipping thresholds, delivery windows, and express checkout cues clear early." },
      { title: "Code Implementation & QA", detail: "Applying approved UI refinements natively in Liquid and CSS on a staging theme." }
    ],
    benefits: [
      { title: "Frictionless Buying Clarity", detail: "Answers shopper questions about sizing, shipping, and returns right near the buy button." },
      { title: "Designed for Mobile Shoppers", detail: "Eliminates awkward scrolling and hidden controls on smaller screens." },
      { title: "Practical Implementation", detail: "Approved UX improvements are built directly into your Shopify theme rather than stopping at suggestions." }
    ],
    process: [
      { step: "01", title: "Storefront & Analytics Review", description: "Inspect current funnel drop-offs, device splits, and optionally gather heatmap context." },
      { step: "02", title: "Heuristic UX Walkthrough", description: "Audit navigation, collection filtering, product page clarity, and cart behavior." },
      { step: "03", title: "Prioritized Recommendations", description: "Present clear, evidence-backed UX changes ranked by impact and implementation effort." },
      { step: "04", title: "UI & Liquid Implementation", description: "Build approved layout improvements inside your staging theme." },
      { step: "05", title: "QA & Post-Update Monitoring", description: "Verify interactions across devices and review ongoing shopper behavior." }
    ],
    visualType: "opt-cro",
    visualCaption: "Example product page conversion wireframe illustrating above-the-fold clarity and trust placement.",
    limitationsNote:
      "Conversion rates vary with product pricing, offer competitiveness, and traffic quality. We focus on removing verifiable UX friction rather than promising fixed conversion rate multipliers.",
    faqs: [
      {
        q: "Do I need a brand-new theme to improve conversion rates?",
        a: "Usually not. Focused layout, clarity, navigation, and cart improvements on your existing Online Store 2.0 theme often resolve the highest-impact usability friction."
      },
      {
        q: "Can we start with an audit before committing to theme changes?",
        a: "Yes. You can begin with our Shopify Store Audit or request a scoped CRO Assessment and decide which changes to implement next."
      }
    ],
    relatedServices: [
      { title: "Shopify Growth & Optimization", path: "/shopify-optimization", description: "See SEO, Speed, and CRO working together.", badge: "Overview" },
      { title: "Shopify Store Audit", path: "/shopify-store-audit", description: "Structured store teardown covering UX and SEO leaks.", badge: "Audit" },
      { title: "Shopify Not Converting Guide", path: "/shopify-not-converting", description: "Explore common storefront conversion killers.", badge: "Guide" }
    ]
  },

  // CATEGORY 5: MARKETING & CUSTOMER RETENTION (3 INDIVIDUAL PAGES)
  "email-marketing": {
    id: "email-marketing",
    slug: "email-marketing",
    path: "/services/email-marketing",
    categoryId: "marketing",
    categoryName: "Marketing & Customer Retention",
    categoryPath: "/marketing-retention",
    isMigration: false,
    seoTitle: "Shopify Email & SMS Marketing Setup | Klaviyo Flows | Sheun Hub",
    metaDescription:
      "Configure Klaviyo or Omnisend email and SMS retention workflows synced cleanly to Shopify. Welcome series, abandoned checkout recovery, and branded templates.",
    keywords:
      "Shopify email marketing, Shopify Klaviyo setup, Shopify SMS marketing, abandoned checkout flow, retention automation, Sheun Hub",
    title: "Email & SMS Marketing",
    h1: "Shopify Email & SMS Retention Systems Synced Cleanly to Store Events.",
    subtitle:
      "Turn store visits and first orders into ongoing customer relationships with properly authenticated Klaviyo or Omnisend integration, permission-compliant opt-in forms, and core automated retention flows.",
    primaryCta: "Enquire About Email & SMS Setup",
    problemHeadline: "Relying Only on Cold Traffic Limits Store Efficiency",
    problemSummary:
      "Many Shopify brands focus solely on bringing new visitors to the site while leaving default unbranded checkout emails in place, skipping browse or cart abandonment triggers, or connecting poorly styled opt-in popups that interrupt mobile browsing.",
    problemPoints: [
      "Unauthenticated sending domains hurting inbox deliverability.",
      "Missing or poorly timed welcome, browse abandonment, and cart recovery flows.",
      "Intrusive opt-in forms hurting mobile experience and page speed.",
      "Generic email templates disconnected from store typography and product feeds."
    ],
    solutionHeadline: "Technically Sound Lifecycle Automation",
    solutionSummary:
      "Sheun Hub connects Klaviyo, Omnisend, or Shopify Email cleanly to your store's customer and checkout events, configures dedicated sending domain DNS records, styles subtle opt-in modals, and builds foundational welcome, cart, and post-purchase workflows.",
    includedSummary: [
      "Klaviyo / Omnisend / Shopify Email technical integration",
      "Branded sending domain (SPF/DKIM/DMARC) DNS configuration guidance",
      "Mobile-friendly list capture popup styling matching your theme",
      "Core behavioral flows (Welcome, Browse Abandonment, Abandoned Cart/Checkout, Post-Purchase)",
      "SMS compliance settings and opt-in workflow configuration where supported"
    ],
    deliverables: [
      { title: "Platform & Event Sync", detail: "Verifying Viewed Product, Added to Cart, Started Checkout, and Placed Order events." },
      { title: "Sender Authentication", detail: "Setting up branded sending domains to support reliable inbox placement." },
      { title: "Custom-Styled Opt-In Modals", detail: "Clean email/SMS capture forms aligned with mobile UX best practices." },
      { title: "Core Retention Flow Build", detail: "Configuring triggers, conditional splits, and dynamic product blocks." },
      { title: "Branded Email Templates", detail: "Reusable email layouts aligned with your storefront colors and fonts." },
      { title: "Trigger QA & Launch", detail: "Running test trigger events before setting workflows live." }
    ],
    benefits: [
      { title: "Consistent Customer Communication", detail: "Timely, automated follow-ups engage shoppers cleanly without manual daily effort." },
      { title: "Theme-Cohesive Capture", detail: "Popups and footers look native to your Shopify design." }
    ],
    process: [
      { step: "01", title: "Account & Deliverability Review", description: "Audit existing subscriber lists, DNS authentication, and Shopify sync status." },
      { step: "02", title: "Technical DNS & Pixel Setup", description: "Connect Shopify events and configure branded sending records." },
      { step: "03", title: "Template & Opt-In Design", description: "Create cohesive email layouts and unobtrusive capture modals." },
      { step: "04", title: "Workflow Configuration", description: "Build and style Welcome, Abandonment, and Post-Purchase sequences." },
      { step: "05", title: "Trigger Verification & Go-Live", description: "Verify live event firing and hand over campaign documentation." }
    ],
    visualType: "mkt-email",
    visualCaption: "Example Shopify-to-Klaviyo behavioral flow structure.",
    faqs: [
      {
        q: "Which email marketing platform do you recommend for Shopify?",
        a: "Klaviyo and Omnisend offer deep event triggers and dynamic product catalogs for growing stores, while Shopify Email works well for simpler early-stage needs."
      },
      {
        q: "Do you handle SMS regulatory compliance setup?",
        a: "We configure standard opt-in checkboxes, disclosure links, and quiet-hour settings supported by your chosen SMS provider, while merchants review regional legal terms with counsel."
      }
    ],
    relatedServices: [
      { title: "Marketing & Customer Retention", path: "/marketing-retention", description: "View all retention and acquisition support services.", badge: "Overview" },
      { title: "App Configuration & Integrations", path: "/services/apps", description: "Integrate apps smoothly into your Shopify theme.", badge: "Development" },
      { title: "Conversion Rate Optimization", path: "/services/cro", description: "Ensure traffic captured by flows lands on clear product pages.", badge: "Optimization" }
    ]
  },

  "paid-ads": {
    id: "paid-ads",
    slug: "paid-ads",
    path: "/services/paid-ads",
    categoryId: "marketing",
    categoryName: "Marketing & Customer Retention",
    categoryPath: "/marketing-retention",
    isMigration: false,
    seoTitle: "Shopify Paid Ads & Tracking Setup | Social Funnels | Sheun Hub",
    metaDescription:
      "Align your Shopify storefront with paid acquisition through reliable pixel/CAPI setup, clean product feeds, and conversion-focused landing pages by Sheun Hub.",
    keywords:
      "Shopify paid ads setup, Meta Conversions API Shopify, Google Merchant Center Shopify, TikTok pixel Shopify, Sheun Hub",
    title: "Paid Ads & Social Funnels",
    h1: "Paid Acquisition Tracking & Storefront Funnel Alignment for Shopify.",
    subtitle:
      "Ensure ad spend across Meta, Google Shopping, and TikTok connects cleanly to accurate Shopify conversion events, healthy product feeds, and structured landing pages built to convert clicks.",
    primaryCta: "Discuss Acquisition Setup",
    problemHeadline: "Why Technical Tracking & Landing Page Gaps Hurt Ad Efficiency",
    problemSummary:
      "Ad campaigns struggle when browser-only pixels miss checkout conversions, Google Merchant Center rejects product feeds due to missing GTIN or policy details, or ad clicks send shoppers to slow, disorganized pages that fail to reinforce the ad's message.",
    problemPoints: [
      "Duplicate or missing purchase events skewing ad platform reporting.",
      "Google Merchant Center disapprovals caused by unmapped feed attributes or policy pages.",
      "Disconnect between ad creative angles and the storefront landing page experience.",
      "Legacy pixel snippets injected directly in theme.liquid instead of Shopify Web Pixels."
    ],
    solutionHeadline: "Clean Event Tracking, Feeds & Storefront Readiness",
    solutionSummary:
      "Sheun Hub configures Shopify-native Conversions API (CAPI) channels, resolves Google Merchant Center catalog hygiene, aligns landing page layouts with campaign offers, and helps structure initial prospecting and retargeting setups.",
    includedSummary: [
      "Meta Pixel & Conversions API (CAPI) channel configuration",
      "Google & YouTube channel / Merchant Center product feed alignment",
      "TikTok Pixel & catalog sync setup",
      "Dedicated campaign landing page layout adjustments inside Shopify",
      "Removal of duplicate legacy tracking snippets from theme files"
    ],
    deliverables: [
      { title: "Conversions API & Pixel Verification", detail: "Testing ViewContent, AddToCart, InitiateCheckout, and Purchase event firing cleanly." },
      { title: "Product Feed & Policy Hygiene", detail: "Checking SKU, availability, shipping, and policy attributes for Merchant Center." },
      { title: "Landing Page Alignment", detail: "Structuring above-the-fold clarity for traffic arriving from specific social or search ads." },
      { title: "Funnel Structure Setup", detail: "Organizing prospecting and dynamic catalog retargeting structures cleanly." }
    ],
    benefits: [
      { title: "Reliable Attribution Data", detail: "Cleaner server-side and pixel deduplication helps platforms optimize accurately." },
      { title: "Seamless Ad-to-Store Continuity", detail: "Visitors land on fast, coherent Shopify pages matching campaign promises." }
    ],
    process: [
      { step: "01", title: "Tracking & Feed Audit", description: "Review active pixels, Web Pixels settings, Merchant Center status, and landing pages." },
      { step: "02", title: "Channel & CAPI Configuration", description: "Configure official Shopify sales channels and eliminate duplicate script tags." },
      { step: "03", title: "Feed & Landing Page Prep", description: "Fix catalog feed warnings and refine target product or collection landing pages." },
      { step: "04", title: "Campaign & Event QA", description: "Test live event deduplication and URL UTM tagging." },
      { step: "05", title: "Handover & Measurement Notes", description: "Confirm clean reporting inside ad managers and Shopify analytics." }
    ],
    visualType: "mkt-ads",
    visualCaption: "Example Shopify Conversions API, Merchant Feed, and Landing Page funnel alignment.",
    limitationsNote:
      "Ad performance depends heavily on offer strength, product margins, creative production, and market competition. We do not promise guaranteed ROAS or cost-per-acquisition figures.",
    faqs: [
      {
        q: "Can you fix duplicate Meta Purchase events in my Shopify store?",
        a: "Yes. Duplicate firing typically happens when merchants have both the official Facebook & Instagram Shopify channel and hardcoded script tags inside theme.liquid or Additional Scripts. We audit and deduplicate them cleanly."
      },
      {
        q: "Do you produce video ads?",
        a: "Our focus is technical tracking setup, Merchant Center feed readiness, campaign structure, and Shopify landing page engineering rather than full video production studios."
      }
    ],
    relatedServices: [
      { title: "Marketing & Customer Retention", path: "/marketing-retention", description: "Overview of retention and funnel services.", badge: "Overview" },
      { title: "Conversion Rate Optimization", path: "/services/cro", description: "Improve landing page usability before scaling ad spend.", badge: "Optimization" },
      { title: "Shopify Speed Optimization", path: "/services/speed", description: "Keep ad landing pages fast on mobile.", badge: "Optimization" }
    ]
  },

  "influencer-affiliate": {
    id: "influencer-affiliate",
    slug: "influencer-affiliate",
    path: "/services/influencer-affiliate",
    categoryId: "marketing",
    categoryName: "Marketing & Customer Retention",
    categoryPath: "/marketing-retention",
    isMigration: false,
    seoTitle: "Shopify Influencer & Affiliate Portal Setup | Tracking | Sheun Hub",
    metaDescription:
      "Configure Shopify Collabs, UpPromote, or GoAffPro affiliate portals, referral link tracking, and creator registration pages styled natively to your store.",
    keywords:
      "Shopify affiliate marketing setup, Shopify Collabs setup, UpPromote GoAffPro configuration, influencer portal Shopify, Sheun Hub",
    title: "Influencer & Affiliate Marketing",
    h1: "Shopify Affiliate & Creator Tracking Systems Integrated Seamlessly.",
    subtitle:
      "Launch a structured referral and creator partnership portal using supported Shopify affiliate apps, complete with custom-styled sign-up pages, tracked discount links, and clean commission workflows.",
    primaryCta: "Enquire About Affiliate Setup",
    problemHeadline: "Managing Creator Referrals Manually Does Not Scale",
    problemSummary:
      "Tracking creator codes in spreadsheets and handling manual outreach messages leads to broken attribution, delayed commission calculations, and an unbranded partner sign-up experience that discourages quality affiliates.",
    problemPoints: [
      "Unstyled third-party registration pages that feel disconnected from your main brand.",
      "Unclear commission tiers, cookie windows, or conflicting coupon code stacking rules.",
      "Manual order reconciliation wasting team hours every payout cycle."
    ],
    solutionHeadline: "Branded Affiliate Infrastructure Inside Shopify",
    solutionSummary:
      "Sheun Hub configures Shopify Collabs, UpPromote, or GoAffPro cleanly inside your store, styles the ambassador sign-up experience to match your theme, sets up referral tracking and payout rules, and verifies attribution using test orders.",
    includedSummary: [
      "Supported affiliate app setup (Shopify Collabs, UpPromote, or GoAffPro)",
      "Branded affiliate registration page & storefront footer integration",
      "Commission tier rules, discount code tracking, and cookie window setup",
      "Creator outreach and brief template foundations",
      "Test referral purchase verification prior to launch"
    ],
    deliverables: [
      { title: "Affiliate App Configuration", detail: "Setting up program rules, commission rates, and supported payout options." },
      { title: "Theme-Aligned Sign-Up Portal", detail: "Embedding or styling the creator registration form to blend with your Shopify site." },
      { title: "Referral Link & Coupon Testing", detail: "Verifying attribution accuracy across links and personal discount codes." },
      { title: "Program Guidelines & Templates", detail: "Providing structured onboarding guidelines for creator collaborations." }
    ],
    benefits: [
      { title: "Automated Attribution", detail: "Referred orders credit the right creator automatically without manual tracking sheets." },
      { title: "Professional Partner Onboarding", detail: "Creators sign up through a clean, branded portal hosted cleanly alongside your storefront." }
    ],
    process: [
      { step: "01", title: "Program Structure & App Selection", description: "Choose between Shopify Collabs, UpPromote, or GoAffPro and define commission tiers." },
      { step: "02", title: "App Installation & Rules Config", description: "Set cookie duration, payout thresholds, and code stacking exclusions." },
      { step: "03", title: "Portal Styling & Store Integration", description: "Match visual branding and add clean footer/navigation access where desired." },
      { step: "04", title: "Attribution Testing", description: "Run simulated referral link and coupon checkout tests to confirm accurate tracking." },
      { step: "05", title: "Launch & Program Handover", description: "Provide clear steps for approving creators and reviewing payouts." }
    ],
    visualType: "mkt-influencer",
    visualCaption: "Example Shopify affiliate portal registration and referral attribution workflow.",
    faqs: [
      {
        q: "Should we use Shopify Collabs or a dedicated app like UpPromote?",
        a: "Shopify Collabs is integrated natively for many merchants at no extra app base fee, while tools like UpPromote or GoAffPro offer deeper multi-tier commission rules and custom portal styling depending on your plan."
      },
      {
        q: "Does affiliate script tracking slow down checkout?",
        a: "We configure official Shopify app integrations cleanly so tracking loads asynchronously without interfering with normal shopper checkouts."
      }
    ],
    relatedServices: [
      { title: "Marketing & Customer Retention", path: "/marketing-retention", description: "Explore all marketing and retention services.", badge: "Overview" },
      { title: "App Configuration & Integrations", path: "/services/apps", description: "Clean theme integration for third-party Shopify tools.", badge: "Development" },
      { title: "Email & SMS Marketing", path: "/services/email-marketing", description: "Nurture referred traffic into repeat buyers.", badge: "Retention" }
    ]
  }
};

export const categoryOrder: ServiceCategoryId[] = [
  "migration",
  "development",
  "maintenance",
  "optimization",
  "marketing"
];

export const platformMigrations: ServiceItem[] = serviceCategories.migration.serviceIds.map(
  (id) => individualServices[id]
);

export const allServicesList: ServiceItem[] = categoryOrder.flatMap((catId) =>
  serviceCategories[catId].serviceIds.map((id) => individualServices[id])
);
