import { Link } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle2, Code2, Globe, RefreshCw, Search, ShieldCheck, Zap } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";
import Reveal from "../components/motion/Reveal";

const readinessPillars = [
  {
    icon: RefreshCw,
    title: "1. Audit Legacy Platform Bottlenecks",
    desc: "If your business is still wrestling with slow WooCommerce plugin updates, Wix storefront constraints, Squarespace limitations, or Etsy marketplace fees, schedule your Shopify migration outside peak sales windows.",
    link: { label: "Explore Shopify Migration", to: "/shopify-migration" }
  },
  {
    icon: Code2,
    title: "2. Upgrade to Clean Online Store 2.0 Architecture",
    desc: "Replace bloated page builders and outdated Liquid snippets with modular Online Store 2.0 sections so merchandising teams can launch seasonal collections cleanly without breaking mobile layouts.",
    link: { label: "Explore Store Development", to: "/shopify-development" }
  },
  {
    icon: Zap,
    title: "3. Prune Uninstalled App Leftovers & Heavy Scripts",
    desc: "Orphaned tracking tags and redundant storefront apps silently slow down mobile browsing. A technical speed cleanup helps ensure ad clicks reach product pages smoothly.",
    link: { label: "Explore Speed Optimization", to: "/services/speed" }
  },
  {
    icon: Search,
    title: "4. Verify Technical SEO, Canonicals & Structured Data",
    desc: "Audit product titles, meta descriptions, collection headings, 301 redirect chains, and Schema.org Product markup before high-intent search demand ramps up.",
    link: { label: "Explore SEO Optimization", to: "/services/seo" }
  },
  {
    icon: Globe,
    title: "5. Prepare International Markets & Tax Settings",
    desc: "Configure currency rounding, regional payment methods, clear international shipping zones, and delivered duties settings for merchants serving the US, UK, Canada, Australia, and Europe.",
    link: { label: "Explore Store Setup", to: "/services/setup" }
  },
  {
    icon: ShieldCheck,
    title: "6. Test Cart, Checkout & App Integrations in Staging",
    desc: "Resolve JavaScript app conflicts, mobile menu breaks, and checkout edge cases inside a duplicate staging theme before promotional traffic arrives.",
    link: { label: "Explore Maintenance & Support", to: "/shopify-maintenance" }
  }
];

export default function Seasonal2027Guide() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Prepare Your E-commerce Store for 2027",
    "description": "A technical Shopify readiness guide covering platform migration planning, theme hygiene, speed cleanup, technical SEO checks, and checkout reliability ahead of 2027.",
    "url": "https://www.sheun.online/blog/prepare-ecommerce-store-for-2027",
    "author": {
      "@type": "Person",
      "name": "Emmanuel Adedayo (Sheun)",
      "url": "https://www.sheun.online/about"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Sheun Hub",
      "url": "https://www.sheun.online"
    }
  };

  return (
    <PageWrapper
      title="Prepare Your E-commerce Store for 2027 | Sheun Hub"
      description="Actionable technical checklist to prepare your online store for 2027: Shopify migration timing, Online Store 2.0 architecture, Core Web Vitals cleanup, and SEO hygiene."
      keywords="Prepare ecommerce store for 2027, Shopify 2027 readiness checklist, Shopify migration planning, technical SEO Shopify, Sheun Hub"
      canonical="/blog/prepare-ecommerce-store-for-2027"
      type="article"
      schema={schema}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: "Prepare Your E-commerce Store for 2027", path: "/blog/prepare-ecommerce-store-for-2027" }
      ]}
    >
      <section className="relative page-hero-padding pb-16 md:pb-20 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-4xl space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-white/60">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-[#6D28D9] dark:hover:text-white">Blog</Link>
            <span>/</span>
            <span className="text-[#6D28D9] dark:text-[#A78BFA]">2027 Store Readiness</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C2410C]/10 dark:bg-[#FF8A70]/15 border border-[#C2410C]/25 dark:border-[#FF8A70]/30 text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF8A70]">
            <Calendar size={14} />
            <span>Seasonal Technical Guide</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.12]">
            Prepare Your E-commerce Store for 2027
          </h1>

          <p className="text-lg text-[#475569] dark:text-white/75 leading-relaxed">
            Whether you are planning a full platform migration to Shopify or tightening your existing storefront architecture, preparing early protects search visibility, reduces technical debt, and keeps your store ready for international buyers.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-5xl space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {readinessPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div
                  className="p-7 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 shadow-sm flex flex-col justify-between space-y-5 h-full"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA] flex items-center justify-center">
                      <pillar.icon size={19} />
                    </div>
                    <h2 className="text-xl font-bold text-[#0F172A] dark:text-white">{pillar.title}</h2>
                    <p className="text-sm text-[#475569] dark:text-white/75 leading-relaxed">{pillar.desc}</p>
                  </div>
                  <Link
                    to={pillar.link.to}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
                  >
                    <span>{pillar.link.label}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="p-7 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-4">
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">Pre-2027 Storefront Launch Checklist</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Audit 404 URLs and legacy 301 redirects in Google Search Console",
                  "Verify cart drawer, variant swatches, and checkout flow on iOS and Android",
                  "Remove orphaned code left behind by deactivated apps",
                  "Confirm shipping zones, tax calculations, and multi-currency rounding",
                  "Review product schema markup and XML sitemap indexability",
                  "Duplicate live theme before deploying seasonal landing page changes"
                ].map((check) => (
                  <div key={check} className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-white/80">
                    <CheckCircle2 size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFFFFF] dark:bg-navy">
        <div className="container mx-auto px-6 max-w-4xl">
          <ProjectEnquiryForm
            defaultService="Shopify Migration (General)"
            heading="Plan Your 2027 Shopify Upgrade or Migration"
            subheading="Share your current store URL and goals for 2027 so we can recommend the right migration, rebuild, or optimization roadmap."
            ctaLabel="Request Readiness Quote"
          />
        </div>
      </section>
    </PageWrapper>
  );
}
