import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, Code2, RefreshCw, Search, Sparkles, TrendingUp, Wrench, Video } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";
import ArchStack, { type Pillar } from "../components/motion/ArchStack";
import Reveal from "../components/motion/Reveal";
import { serviceCategories, individualServices, categoryOrder, type ServiceCategoryId } from "../data/serviceArchitecture";

const categoryIcons: Record<ServiceCategoryId, any> = {
  migration: RefreshCw,
  development: Code2,
  maintenance: Wrench,
  optimization: Search,
  marketing: TrendingUp
};

const overviewFaqs = [
  {
    q: "What makes Shopify migration and development different at Sheun Hub?",
    a: "Rather than treating migration, Liquid engineering, and technical SEO as separate afterthoughts, we structure catalog data, 301 redirects, responsive Online Store 2.0 themes, and technical troubleshooting under one unified workflow."
  },
  {
    q: "Do you work with international Shopify merchants outside one region?",
    a: "Yes. Sheun Hub supports e-commerce businesses across the United States, United Kingdom, Canada, Australia, and Europe remotely with direct technical communication."
  },
  {
    q: "Can we start with a focused audit or fix before committing to a larger build?",
    a: "Yes. You can begin with a targeted service such as Bug Fixing, Theme Troubleshooting, a Shopify Store Audit, or a 48-Hour Shopify SEO Sprint."
  },
  {
    q: "How are quotes determined across different Shopify services?",
    a: "Because store complexity, product counts, third-party integrations, and source platform structures vary significantly, we provide tailored scope estimates after reviewing your store requirements."
  }
];

const serviceArchPillars: Pillar[] = categoryOrder.map((catId) => {
  const cat = serviceCategories[catId];
  return {
    key: cat.id,
    title: cat.name,
    description: cat.subtitle,
    points: cat.keyFocusAreas.map((area) => `${area.title}: ${area.description}`)
  };
});

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Shopify Migration, Development, Maintenance & Optimization Services | Sheun Hub",
      "description": "Structured five-category Shopify services covering store migrations, Liquid development, technical support, SEO, speed, CRO, and customer retention.",
      "url": "https://www.sheun.online/services"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": overviewFaqs.map((faq) => ({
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
      title="Shopify Migration, Development & Support Services | Sheun Hub"
      description="Explore Sheun Hub's five specialized Shopify service categories: Migration, Store Development, Maintenance & Technical Support, Growth Optimization, and Retention."
      keywords="Shopify Migration Services, Shopify Store Development, Shopify Maintenance Support, Shopify SEO Optimization, Sheun Hub"
      canonical="/services"
      schema={schema}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" }
      ]}
    >
      {/* Hero */}
      <section className="relative page-hero-padding pb-20 md:pb-24 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#6D28D9]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10 space-y-8">
          <div className="max-w-4xl space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D28D9]/10 border border-[#6D28D9]/25 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              Five-Category Service Architecture
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.1]">
              Shopify Migration, Development & Technical Solutions.
            </h1>
            <p className="text-lg sm:text-xl text-[#475569] dark:text-white/75 leading-relaxed max-w-3xl">
              Sheun Hub helps e-commerce businesses migrate to Shopify, build professionally developed online stores, resolve technical problems, and improve store performance.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services-quote-form"
                className="btn-shine px-7 py-4 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#6D28D9]/25 inline-flex items-center gap-2.5 transition-all"
              >
                <span>Request a Project Quote</span>
                <ArrowRight size={17} />
              </a>
              <Link
                to="/shopify-migration"
                className="px-7 py-4 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-slate-200/70 dark:hover:bg-white/15 text-[#0F172A] dark:text-white border border-[#E2E8F0] dark:border-white/15 font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all"
              >
                <span>Explore Shopify Migration</span>
              </Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-call-booking-modal"))}
                className="px-5 py-4 rounded-full text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-2 cursor-pointer"
              >
                <Video size={16} />
                <span>Free 30-Min Discovery Call</span>
              </button>
            </div>
          </div>

          {/* Quick Category Jump Bar */}
          <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[#E2E8F0] dark:border-white/10">
            {categoryOrder.map((catId) => {
              const cat = serviceCategories[catId];
              const Icon = categoryIcons[catId];
              return (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 hover:border-[#6D28D9] text-xs font-bold text-[#0F172A] dark:text-white transition-colors"
                >
                  <Icon size={14} className="text-[#6D28D9] dark:text-[#A78BFA]" />
                  <span>{cat.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Five Grouped Category Sections */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-20">
          {categoryOrder.map((catId, catIdx) => {
            const cat = serviceCategories[catId];
            const Icon = categoryIcons[catId];
            const items = cat.serviceIds.map((id) => individualServices[id]).filter(Boolean);

            return (
              <div
                key={cat.id}
                id={`cat-${cat.id}`}
                className="scroll-mt-28 space-y-8"
              >
                <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E2E8F0] dark:border-white/10">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                        Category 0{catIdx + 1} · {cat.badge}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] dark:text-white tracking-tight">
                      {cat.name}
                    </h2>
                    <p className="text-sm sm:text-base text-[#475569] dark:text-white/70 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>

                  <Link
                    to={cat.path}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/15 hover:border-[#6D28D9] text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white shrink-0 transition-all shadow-sm"
                  >
                    <span>View {cat.shortName} Overview</span>
                    <ArrowRight size={14} />
                  </Link>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((svc, idx) => (
                    <Reveal key={svc.id} delay={idx * 0.08} className="flex">
                      <Link
                        to={svc.path}
                        className="group w-full p-7 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 hover:border-[#6D28D9]/50 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-5"
                      >
                        <div className="space-y-3">
                          <h3 className="text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                            {svc.title}
                          </h3>
                          <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                            {svc.subtitle}
                          </p>
                          <ul className="space-y-1.5 pt-2">
                            {svc.includedSummary.slice(0, 2).map((pt) => (
                              <li key={pt} className="flex items-start gap-2 text-xs text-[#334155] dark:text-white/75">
                                <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                          <span>Learn More</span>
                          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Shopify Architecture Stack */}
      <section
        id="services-list"
        className="py-20 md:py-28 bg-[#0B151D] text-[#F9FAFB] border-b border-white/10 relative overflow-hidden"
        aria-label="Shopify Service Architecture Matrix"
      >
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-xs font-bold uppercase tracking-wider text-[#C4B5FD]">
                <Sparkles size={14} />
                Modular Technical Systems
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15]">
                Built for Speed.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#8B5CF6]">
                  Engineered to Convert.
                </span>
              </h2>
              <p className="text-[#CBD5E1] text-base leading-relaxed">
                Every service we offer is constructed as a decoupled, high-performance module designed to increase revenue without bogging down your store with bloated code.
              </p>
            </div>
            <a
              href="#cat-migration"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F0ABFC] hover:text-white transition-colors shrink-0"
            >
              View Packages <ArrowRight size={14} />
            </a>
          </Reveal>

          <ArchStack darkSurface pillars={serviceArchPillars} />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-4xl space-y-8">
          <Reveal className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Common Questions
            </span>
            <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Working With Sheun Hub
            </h2>
          </Reveal>

          <div className="space-y-4">
            {overviewFaqs.map((faq, idx) => (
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

      {/* Project Enquiry Form */}
      <section id="services-quote-form" className="py-20 md:py-24 bg-[#F8FAFC] dark:bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <ProjectEnquiryForm
            defaultService="Shopify Migration (General)"
            heading="Request a Tailored Shopify Quote"
            subheading="Select your needed service category below and share your website URL so we can review your requirements."
            ctaLabel="Request Project Quote"
          />
        </div>
      </section>
    </PageWrapper>
  );
}
