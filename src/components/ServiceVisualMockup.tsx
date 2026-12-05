import { ArrowRight, CheckCircle2, Code2, Database, FileCode, Globe, Layers, Lock, Mail, RefreshCw, Search, ShieldCheck, ShoppingBag, Sparkles, TrendingUp, Users, Wrench, Zap } from "lucide-react";
import type { ServiceVisualType } from "../data/serviceArchitecture";

interface ServiceVisualMockupProps {
  visualType: ServiceVisualType;
  caption?: string;
}

export default function ServiceVisualMockup({ visualType, caption }: ServiceVisualMockupProps) {
  const renderVisual = () => {
    switch (visualType) {
      case "migration-overview":
      case "migration-woocommerce":
      case "migration-wix":
      case "migration-wordpress":
      case "migration-squarespace":
      case "migration-etsy": {
        const sourceMap: Record<string, { label: string; routes: [string, string][]; scope: string[] }> = {
          "migration-overview": {
            label: "Source Platform (Woo / Wix / WP / Squarespace / Etsy)",
            routes: [
              ["/shop/legacy-item", "/products/item-handle"],
              ["/product-category/sale", "/collections/sale"],
              ["/2025/article-slug", "/blogs/journal/article-slug"],
            ],
            scope: ["Products & Variants", "SKUs & Inventory", "Collections", "Customer Records", "SEO 301 Map"],
          },
          "migration-woocommerce": {
            label: "WooCommerce / WordPress DB",
            routes: [
              ["/product/linen-jacket/", "/products/linen-jacket"],
              ["/product-category/outerwear/", "/collections/outerwear"],
              ["/tag/winter-edit/", "/collections/winter-edit"],
            ],
            scope: ["Variable Products", "Taxonomies -> Collections", "Order & Customer History", "Yoast/RankMath Meta"],
          },
          "migration-wix": {
            label: "Wix Stores Catalog",
            routes: [
              ["/product-page/travel-pack", "/products/travel-pack"],
              ["/shop?Collection=Bags", "/collections/bags"],
              ["/post/packing-guide", "/blogs/news/packing-guide"],
            ],
            scope: ["Catalog & Options", "Digital / Physical Rules", "Clean OS 2.0 Theme", "301 Redirect Map"],
          },
          "migration-wordpress": {
            label: "WordPress CMS & Shortcodes",
            routes: [
              ["/2024/11/editorial-guide/", "/blogs/editorial/editorial-guide"],
              ["/services/package-a/", "/pages/package-a"],
              ["/category/resources/", "/blogs/resources"],
            ],
            scope: ["Editorial HTML Cleanup", "Shortcode Strip & Rebuild", "Permalink 301 Rules", "Shopify Catalog Setup"],
          },
          "migration-squarespace": {
            label: "Squarespace Commerce",
            routes: [
              ["/store/p/ceramic-mug", "/products/ceramic-mug"],
              ["/store/tableware", "/collections/tableware"],
              ["/journal/craft-process", "/blogs/journal/craft-process"],
            ],
            scope: ["Minimalist Brand Parity", "Product & Variant Import", "Order History Export", "DNS & Domain Switch"],
          },
          "migration-etsy": {
            label: "Etsy Seller Shop",
            routes: [
              ["Etsy Marketplace Listing", "/products/custom-craft-item"],
              ["Shop Sections", "/collections/handcrafted"],
              ["Buyer Email Opt-In Plan", "Shopify Owned Storefront"],
            ],
            scope: ["CSV Catalog Import", "Personalization Fields", "Zero Marketplace Fees", "Brand Domain Ownership"],
          },
        };

        const cfg = sourceMap[visualType] || sourceMap["migration-overview"];

        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
              {/* Source Panel */}
              <div className="md:col-span-4 p-4 rounded-2xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#475569] dark:text-white/60">Source Environment</span>
                  <Database size={15} className="text-[#8B5CF6]" />
                </div>
                <p className="font-bold text-sm text-[#0F172A] dark:text-white mb-3">{cfg.label}</p>
                <div className="space-y-1.5">
                  {cfg.scope.map((item) => (
                    <div key={item} className="text-xs px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-white/5 text-[#334155] dark:text-white/80 border border-[#E2E8F0] dark:border-white/10">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Transform Bridge */}
              <div className="md:col-span-3 flex flex-col items-center justify-center text-center gap-2 py-2">
                <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center shadow-lg shadow-[#6D28D9]/25">
                  <RefreshCw size={20} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                  Structured Mapping
                </span>
                <p className="text-[11px] text-[#475569] dark:text-white/60 max-w-[160px]">
                  Schema validation, metadata transfer & 301 rules
                </p>
              </div>

              {/* Shopify Target Panel */}
              <div className="md:col-span-4 p-4 rounded-2xl bg-[#0F172A] text-white border border-white/10 shadow-md">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Shopify Target</span>
                  <ShoppingBag size={15} className="text-emerald-400" />
                </div>
                <p className="font-bold text-sm mb-3">URL Redirect & SEO Map</p>
                <div className="space-y-2">
                  {cfg.routes.map(([oldUrl, newUrl]) => (
                    <div key={oldUrl} className="p-2 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono space-y-1">
                      <div className="text-white/70 truncate">{oldUrl}</div>
                      <div className="flex items-center gap-1.5 text-emerald-400 truncate">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-[9px] font-bold">301</span>
                        <span className="truncate">{newUrl}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case "dev-setup":
      case "dev-dropshipping":
      case "dev-liquid":
      case "dev-plus":
      case "dev-apps": {
        const devCards: Record<string, { title: string; blocks: { name: string; status: string; detail: string }[] }> = {
          "dev-setup": {
            title: "Launch Readiness Architecture Checklist",
            blocks: [
              { name: "Theme & Visual System", status: "Configured", detail: "Online Store 2.0 sections, header mega-nav, responsive typography" },
              { name: "Catalog & Collections", status: "Structured", detail: "Variants, SKUs, tax rules, shipping zones, policy pages" },
              { name: "Payments & Domain", status: "Verified", detail: "Shopify Payments, SSL, primary custom domain & test checkout" },
            ],
          },
          "dev-dropshipping": {
            title: "Supplier Sync & Brand Storefront Flow",
            blocks: [
              { name: "Supplier Integration", status: "Connected", detail: "Clean SKU mapping & inventory sync via supported fulfillment app" },
              { name: "Product Template UX", status: "Built", detail: "Clear shipping timelines, sizing specs & variant selectors" },
              { name: "Order Routing", status: "Automated", detail: "Fulfillment trigger notifications & customer tracking status page" },
            ],
          },
          "dev-liquid": {
            title: "Custom OS 2.0 Liquid Section Schema",
            blocks: [
              { name: "Native JSON Schema", status: "Modular", detail: "Merchant-editable blocks directly inside Shopify Theme Customizer" },
              { name: "Clean Liquid Logic", status: "Lightweight", detail: "Metafields & Metaobjects without heavy page-builder bloat" },
              { name: "Interactive Drawer / Cart", status: "Custom JS", detail: "Vanilla JavaScript cart drawer, swatch switching & bundle rules" },
            ],
          },
          "dev-plus": {
            title: "Shopify Plus Configuration Blueprint",
            blocks: [
              { name: "Checkout Extensibility", status: "Supported", detail: "Upgrade-safe Checkout UI extensions replacing deprecated files" },
              { name: "B2B & Wholesale Catalogs", status: "Configured", detail: "Company profiles, custom price lists & payment terms" },
              { name: "Shopify Flow & Markets", status: "Connected", detail: "Localized storefronts & automated operational triggers" },
            ],
          },
          "dev-apps": {
            title: "App Stack Integration & CSS Alignment",
            blocks: [
              { name: "Theme Style Matching", status: "Aligned", detail: "Custom CSS overrides so widgets match store fonts & palette" },
              { name: "Script Hygiene Check", status: "Verified", detail: "Controlled loading without breaking mobile drawer or cart logic" },
              { name: "Workflow Configuration", status: "Tested", detail: "Subscriptions, reviews, loyalty or search rules verified on staging" },
            ],
          },
        };

        const activeDev = devCards[visualType] || devCards["dev-setup"];

        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Code2 size={16} className="text-[#6D28D9] dark:text-[#A78BFA]" />
                <span className="font-bold text-sm text-[#0F172A] dark:text-white">{activeDev.title}</span>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA] font-bold">
                Staging Theme
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeDev.blocks.map((block) => (
                <div key={block.name} className="p-4 rounded-2xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0F172A] dark:text-white">{block.name}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                      {block.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] dark:text-white/70 leading-relaxed">{block.detail}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case "maint-bug":
      case "maint-theme":
      case "maint-conflicts":
      case "maint-support": {
        const maintSteps =
          visualType === "maint-bug"
            ? ["Duplicate Live Theme", "Isolate Liquid / JS Error", "Patch & Test Mobile Cart", "Publish Safe Release"]
            : visualType === "maint-theme"
            ? ["Audit CSS & Grid Breakpoints", "Repair Header / Product Layout", "Verify Theme Editor Settings", "Cross-Browser QA"]
            : visualType === "maint-conflicts"
            ? ["Inspect DOM & Console Errors", "Locate Conflicting App Script", "Scope & Deduplicate Event Bindings", "Confirm Add-to-Cart Integrity"]
            : ["Scheduled Backup & Audit", "Theme Update Compatibility", "Link & Checkout Checks", "Clear Developer Changelog"];

        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Wrench size={16} className="text-[#6D28D9] dark:text-[#A78BFA]" />
                <span className="font-bold text-sm text-[#0F172A] dark:text-white">Safe Staging Troubleshooting Pipeline</span>
              </div>
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                Zero Live Disruption
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {maintSteps.map((step, i) => (
                <div key={step} className="p-4 rounded-2xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-[#6D28D9] dark:text-[#A78BFA]">Step 0{i + 1}</span>
                    <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-xs font-bold text-[#0F172A] dark:text-white leading-snug">{step}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case "opt-seo":
      case "opt-speed":
      case "opt-cro": {
        const optItems =
          visualType === "opt-seo"
            ? [
                { icon: Search, label: "Canonical & URL Hygiene", note: "Eliminate duplicate /collections/.../products/... indexing paths" },
                { icon: FileCode, label: "Structured JSON-LD Schema", note: "Product offers, breadcrumbs & brand entity verification" },
                { icon: Globe, label: "Sitemap & Heading Audit", note: "Unique collection titles, meta descriptions & clean H1 tags" },
              ]
            : visualType === "opt-speed"
            ? [
                { icon: Zap, label: "Orphan Script Removal", note: "Prune leftover code fragments from previously uninstalled apps" },
                { icon: Layers, label: "Image & Font Preloading", note: "Sized Liquid image tags, lazy below-the-fold media, zero CLS" },
                { icon: Code2, label: "Render-Blocking Deferral", note: "Clean async loading for non-critical theme and widget JS" },
              ]
            : [
                { icon: Layers, label: "Above-the-Fold Clarity", note: "Product value proposition, variant clarity & visible Add to Cart" },
                { icon: ShieldCheck, label: "Checkout Trust & Shipping", note: "Transparent shipping rules, returns summary & mobile UX fixes" },
                { icon: TrendingUp, label: "Behavioral Audit Plan", note: "Prioritized UI refinements informed by real storefront drop-offs" },
              ];

        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {optItems.map((item) => (
              <div key={item.label} className="p-4 rounded-2xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-2.5 shadow-sm">
                <div className="w-9 h-9 rounded-xl bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA] flex items-center justify-center">
                  <item.icon size={18} />
                </div>
                <p className="text-sm font-bold text-[#0F172A] dark:text-white">{item.label}</p>
                <p className="text-xs text-[#475569] dark:text-white/70 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        );
      }

      case "mkt-email":
      case "mkt-ads":
      case "mkt-influencer":
      default: {
        const mktNodes =
          visualType === "mkt-email"
            ? ["Storefront Signup Form", "Welcome Sequence", "Abandoned Checkout Flow", "Post-Purchase Care"]
            : visualType === "mkt-ads"
            ? ["Shopify Product Feed", "Web Pixels / CAPI Setup", "Landing Page Alignment", "Conversion Verification"]
            : ["Branded Partner Page", "Referral Link / Code", "Automated Commission Rule", "Verified Order Attribution"];

        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {mktNodes.map((node, idx) => (
              <div key={node} className="p-4 rounded-2xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 flex flex-col justify-between gap-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#6D28D9] dark:text-[#A78BFA]">
                    Stage {idx + 1}
                  </span>
                  {idx < mktNodes.length - 1 ? (
                    <ArrowRight size={14} className="text-[#94A3B8]" />
                  ) : (
                    <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                  )}
                </div>
                <p className="text-xs font-bold text-[#0F172A] dark:text-white">{node}</p>
              </div>
            ))}
          </div>
        );
      }
    }
  };

  return (
    <div className="rounded-3xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 p-6 md:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
          <Sparkles size={13} />
          Example Technical Architecture Preview
        </span>
        <span className="text-[11px] text-[#475569] dark:text-white/70">
          Illustrative workflow structure
        </span>
      </div>
      {renderVisual()}
      {caption && (
        <p className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-white/10 text-xs text-[#475569] dark:text-white/60">
          {caption}
        </p>
      )}
    </div>
  );
}
