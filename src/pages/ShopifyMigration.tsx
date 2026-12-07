import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, Database, FileSearch, Globe, Info, Layers, RefreshCw, Search, ShieldCheck, ShoppingBag, Sparkles, Video } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import Reveal from "../components/motion/Reveal";
import ServiceVisualMockup from "../components/ServiceVisualMockup";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";
import { serviceCategories, individualServices } from "../data/serviceArchitecture";

const migrationDataChecklist = [
  "Products and catalog descriptions",
  "Product variations and option matrices",
  "SKUs and inventory fields",
  "Collections and category hierarchies",
  "Customer information and shipping addresses",
  "Historical orders where supported",
  "Pages and blog post content",
  "Product images and alt metadata",
  "SEO titles and meta descriptions",
  "URL structures and 301 redirect mapping"
];

const seoPreservationChecks = [
  { title: "Existing URL Analysis", desc: "Full crawl and inventory of active product, collection, page, and editorial URLs on your current site." },
  { title: "URL Mapping & 301 Planning", desc: "Structured 1-to-1 redirect table mapping old URL paths cleanly to new Shopify `/products/` and `/collections/` destinations." },
  { title: "Metadata Transfer", desc: "Preserving SEO page titles, meta descriptions, and structured headings across key landing pages." },
  { title: "Internal Link & Sitemap Checks", desc: "Updating internal navigation links, verifying XML sitemap generation, and checking indexability rules." },
  { title: "Google Search Console Verification", desc: "Submitting the updated Shopify sitemap and monitoring initial post-cutover crawl coverage." }
];

const platformBadges: Record<string, { badge: string; accent: string }> = {
  "woocommerce-to-shopify": { badge: "WordPress Plugin Store", accent: "text-[#6D28D9] dark:text-[#C4B5FD] bg-[#6D28D9]/10 dark:bg-[#8B5CF6]/15 border-[#6D28D9]/25 dark:border-[#8B5CF6]/30" },
  "wix-to-shopify": { badge: "Hosted Builder", accent: "text-[#0F172A] dark:text-white bg-slate-200/70 dark:bg-white/10 border-slate-300 dark:border-white/20" },
  "wordpress-to-shopify": { badge: "Content & Custom CMS", accent: "text-[#0369A1] dark:text-[#7DD3FC] bg-[#0369A1]/10 dark:bg-[#38BDF8]/15 border-[#0369A1]/25 dark:border-[#38BDF8]/30" },
  "squarespace-to-shopify": { badge: "Design-First Storefront", accent: "text-[#475569] dark:text-white/85 bg-slate-200/70 dark:bg-white/10 border-slate-300 dark:border-white/20" },
  "etsy-to-shopify": { badge: "Marketplace Seller", accent: "text-[#C2410C] dark:text-[#FF8A70] bg-[#C2410C]/10 dark:bg-[#FF8A70]/15 border-[#C2410C]/25 dark:border-[#FF8A70]/30" }
};

export default function ShopifyMigration() {
  const category = serviceCategories.migration;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const platformServices = category.serviceIds.map((id) => individualServices[id]).filter(Boolean);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Shopify Migration Services",
      "provider": {
        "@type": "Organization",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      },
      "description": category.metaDescription,
      "url": "https://www.sheun.online/shopify-migration",
      "areaServed": ["United States", "United Kingdom", "Canada", "Australia", "Europe"]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": category.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    }
  ];

  return (
    <PageWrapper
      title={category.seoTitle}
      description={category.metaDescription}
      keywords={category.keywords}
      canonical={category.path}
      schema={schema}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "Shopify Migration", path: "/shopify-migration" }
      ]}
    >
      {/* A. Hero Section */}
      <section className="relative page-hero-padding pb-20 md:pb-28 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#6D28D9]/10 rounded-full blur-[130px] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-white/60">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#6D28D9] dark:hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-[#6D28D9] dark:text-[#A78BFA]">Shopify Migration</span>
          </nav>

          <div className="max-w-4xl space-y-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D28D9]/10 border border-[#6D28D9]/25 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              <RefreshCw size={14} />
              <span>{category.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.1]">
              {category.h1}
            </h1>

            <p className="text-lg sm:text-xl text-[#475569] dark:text-white/75 leading-relaxed max-w-3xl">
              {category.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#migration-quote-form"
                className="btn-shine px-7 py-4 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#6D28D9]/25 inline-flex items-center gap-2.5 transition-all"
              >
                <span>{category.primaryCta}</span>
                <ArrowRight size={17} />
              </a>
              <a
                href="#migration-platforms"
                className="px-7 py-4 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-slate-200/70 dark:hover:bg-white/15 text-[#0F172A] dark:text-white border border-[#E2E8F0] dark:border-white/15 font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2.5 transition-all"
              >
                <span>{category.secondaryCta}</span>
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-call-booking-modal"))}
                className="px-5 py-4 rounded-full text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-2 cursor-pointer"
              >
                <Video size={16} />
                <span>Book Free 30-Min Strategy Call</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* B. Migration Platform Selector */}
      <section id="migration-platforms" className="py-20 md:py-24 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Supported Source Platforms
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Choose Your Current Platform
            </h2>
            <p className="text-base text-[#475569] dark:text-white/70 leading-relaxed">
              Every e-commerce platform exports products, URLs, content, and customer records differently. Select your current platform to inspect the tailored migration workflow.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformServices.map((platform, idx) => {
              const badgeStyle = platformBadges[platform.id] || {
                badge: "Platform Migration",
                accent: "text-[#6D28D9] bg-[#6D28D9]/10 border-[#6D28D9]/25"
              };

              return (
                <Reveal key={platform.id} delay={(idx % 3) * 0.08} className="flex">
                  <Link
                    to={platform.path}
                    className="group w-full p-7 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 hover:border-[#6D28D9]/50 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${badgeStyle.accent}`}>
                          {badgeStyle.badge}
                        </span>
                        <ShoppingBag size={18} className="text-[#6D28D9] dark:text-[#A78BFA]" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0F172A] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                        {platform.title}
                      </h3>
                      <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                        {platform.subtitle}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                      <span>View Migration Scope</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. What We Migrate & Limitations Transparency */}
      <section className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                Data Scope & Precision
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                What We Migrate to Shopify
              </h2>
              <p className="text-base text-[#475569] dark:text-white/70 leading-relaxed">
                We structure and clean catalog, customer, content, and SEO records before import so your Shopify admin launches organized and accurate.
              </p>

              <div className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 flex items-start gap-3">
                <Info size={18} className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#475569] dark:text-white/75 leading-relaxed">
                  <strong>Important Platform Scope Note:</strong> Migration availability for specific fields (such as historical order states, saved customer passwords, third-party review databases, or proprietary plugin fields) depends on source platform access, available export formats, data structure, and API limitations.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {migrationDataChecklist.map((item) => (
                <div
                  key={item}
                  className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 flex items-center gap-3"
                >
                  <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="text-sm font-semibold text-[#0F172A] dark:text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <ServiceVisualMockup
            visualType="migration-overview"
            caption="Example Shopify migration mapping structure showing source platform data transfer and 301 URL redirect alignment."
          />
        </div>
      </section>

      {/* D. SEO Preservation */}
      <section className="py-20 md:py-24 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Technical Search Protection
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              SEO Preservation Framework
            </h2>
            <p className="text-base text-[#475569] dark:text-white/75 leading-relaxed">
              While no developer can honestly guarantee that search rankings will never experience temporary movement during a replatforming event, our migration process is engineered to reduce unnecessary SEO disruption and protect your core search visibility signals.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {seoPreservationChecks.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 3) * 0.08} className="flex">
                <div className="w-full p-6 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-3 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA] flex items-center justify-center">
                    <Search size={18} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">{item.title}</h3>
                  <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. 5-Stage Migration Process */}
      <section className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Structured Execution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Our Five-Stage Migration Process
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {category.processSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.08} className="flex">
                <div className="w-full p-6 rounded-3xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#6D28D9] text-white">
                      Stage {step.step}
                    </span>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. Why Work With Sheun Hub */}
      <section className="py-20 md:py-24 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Engineering Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Why Work With Sheun Hub?
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.whySheunHub.map((reason, idx) => (
              <Reveal key={reason.title} delay={(idx % 3) * 0.08} className="flex">
                <div className="w-full p-6 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-2.5 shadow-sm">
                  <div className="flex items-center gap-2 text-[#6D28D9] dark:text-[#A78BFA] font-bold text-base">
                    <ShieldCheck size={18} />
                    <h3>{reason.title}</h3>
                  </div>
                  <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. Frequently Asked Questions */}
      <section className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          <Reveal className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Migration Clarity
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-4">
            {category.faqs.map((faq, idx) => (
              <Reveal key={faq.q} delay={idx * 0.08}>
                <div className="rounded-2xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-bold text-[#0F172A] dark:text-white cursor-pointer"
                  >
                    <span className="text-base">{faq.q}</span>
                    <ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === idx ? "rotate-180 text-[#6D28D9]" : ""}`} />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-5 text-sm text-[#475569] dark:text-white/75 leading-relaxed border-t border-[#E2E8F0] dark:border-white/10 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* H. Project Enquiry Form CTA */}
      <section id="migration-quote-form" className="py-20 md:py-28 bg-[#F8FAFC] dark:bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <ProjectEnquiryForm
            defaultService="Shopify Migration (General)"
            heading="Request Your Shopify Migration Quote"
            subheading="Tell us which platform you are migrating from, your approximate catalog size, and your target launch timeline."
            ctaLabel="Request a Migration Quote"
          />
        </div>
      </section>
    </PageWrapper>
  );
}
