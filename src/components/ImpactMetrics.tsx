import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Code2, RefreshCw, Search, ShieldCheck } from "lucide-react";

const architecturePillars = [
  {
    id: "migration",
    label: "Structured Migrations",
    tag: "301 & Data Mapping",
    headline: "Move platforms without breaking search foundations or catalog data.",
    description:
      "We extract supported products, variants, SKUs, collections, customer lists, and content, map historical URLs into clean Shopify 301 redirects, and validate every page in staging before DNS cutover.",
    checkpoints: [
      "1-to-1 legacy URL mapping and 301 redirect rule sets",
      "Clean variant matrix and collection hierarchy import",
      "Search Console sitemap verification post-launch"
    ],
    ctaLabel: "Explore Shopify Migration",
    ctaTo: "/shopify-migration"
  },
  {
    id: "engineering",
    label: "Online Store 2.0 Liquid",
    tag: "Modular Architecture",
    headline: "Clean custom Liquid sections without fragile page-builder bloat.",
    description:
      "We build responsive storefronts and custom Shopify sections directly within Online Store 2.0 standards so your team retains full theme editor control with maintainable, fast-loading templates.",
    checkpoints: [
      "Upgrade-safe Liquid sections and custom product templates",
      "Desktop and mobile responsive layout alignment",
      "Payment, tax, shipping, and Shopify Plus checkout config"
    ],
    ctaLabel: "Explore Store Development",
    ctaTo: "/shopify-development"
  },
  {
    id: "optimization",
    label: "Technical SEO & Speed",
    tag: "Performance & Crawl",
    headline: "Eliminate technical friction that holds back organic search and shoppers.",
    description:
      "From pruning orphan scripts left by uninstalled apps to structuring JSON-LD schemas and refining high-intent product page usability, every improvement focuses on measurable storefront quality.",
    checkpoints: [
      "Orphan script cleanup and asset loading refinement",
      "Canonical hygiene, heading hierarchy, and JSON-LD schema",
      "Clear add-to-cart, variant selector, and cart drawer usability"
    ],
    ctaLabel: "Explore Optimization Services",
    ctaTo: "/shopify-optimization"
  }
] as const;

export function ImpactMetrics() {
  const [activePillar, setActivePillar] = useState<(typeof architecturePillars)[number]["id"]>("migration");
  const current = architecturePillars.find((p) => p.id === activePillar) || architecturePillars[0];

  return (
    <section className="py-24 bg-white dark:bg-navy relative overflow-hidden border-b border-[#E2E8F0] dark:border-white/10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D28D9]/10 border border-[#6D28D9]/25 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
            Engineering Standards
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
            Built Around Three Technical Pillars.
          </h2>
          <p className="text-[#475569] dark:text-white/70 text-base sm:text-lg leading-relaxed">
            Instead of shortcuts or unverified claims, Sheun Hub focuses on disciplined data mapping, clean Liquid development, and storefront technical health.
          </p>
        </div>

        <div className="bg-[#09090b] rounded-[36px] p-6 sm:p-10 md:p-12 shadow-2xl relative overflow-hidden border border-white/10 text-white">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9] z-20" />

          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {architecturePillars.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActivePillar(pillar.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  activePillar === pillar.id
                    ? "bg-[#6D28D9] border-[#A78BFA]/50 text-white shadow-lg shadow-[#6D28D9]/30"
                    : "bg-white/10 border-white/15 text-white/85 hover:bg-white/20 hover:text-white"
                }`}
              >
                {pillar.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#F0ABFC]">
                {current.tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug">
                {current.headline}
              </h3>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                {current.description}
              </p>
              <Link
                to={current.ctaTo}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#A78BFA] hover:text-white transition-colors pt-2"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-white/75">
                Verification Focus
              </p>
              <ul className="space-y-3.5">
                {current.checkpoints.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-[#FF8A70] font-bold text-sm">
                <RefreshCw size={16} /> Migration Focus
              </div>
              <p className="text-white/75 text-xs">WooCommerce, Wix, WordPress, Squarespace, Etsy</p>
            </div>
            <div className="space-y-1 md:border-l border-white/10">
              <div className="flex items-center justify-center gap-2 text-[#C4B5FD] font-bold text-sm">
                <Code2 size={16} /> Safe Staging Workflow
              </div>
              <p className="text-white/75 text-xs">Theme updates & fixes tested prior to publishing</p>
            </div>
            <div className="space-y-1 md:border-l border-white/10">
              <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
                <ShieldCheck size={16} /> Global Delivery
              </div>
              <p className="text-white/75 text-xs">Serving US, UK, Canada, Australia & Europe</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
