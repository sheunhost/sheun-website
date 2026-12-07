import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, ShieldCheck, Video } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import Reveal from "../components/motion/Reveal";
import ServiceVisualMockup from "../components/ServiceVisualMockup";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";
import { serviceCategories, individualServices, type ServiceCategoryId } from "../data/serviceArchitecture";

interface CategoryOverviewProps {
  categoryId: Exclude<ServiceCategoryId, "migration">;
}

export default function CategoryOverview({ categoryId }: CategoryOverviewProps) {
  const category = serviceCategories[categoryId];
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const childServices = category.serviceIds.map((id) => individualServices[id]).filter(Boolean);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": category.name,
      "description": category.metaDescription,
      "url": `https://www.sheun.online${category.path}`,
      "isPartOf": {
        "@type": "WebSite",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      }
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
        { name: category.name, path: category.path }
      ]}
    >
      {/* Hero */}
      <section className="relative page-hero-padding pb-20 md:pb-24 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[460px] h-[460px] bg-[#6D28D9]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-white/60">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#6D28D9] dark:hover:text-white">Services</Link>
            <span>/</span>
            <span className="text-[#6D28D9] dark:text-[#A78BFA]">{category.name}</span>
          </nav>

          <div className="max-w-4xl space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D28D9]/10 border border-[#6D28D9]/25 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              {category.badge}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.1]">
              {category.h1}
            </h1>

            <p className="text-lg sm:text-xl text-[#475569] dark:text-white/75 leading-relaxed max-w-3xl">
              {category.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#category-enquiry-form"
                className="btn-shine px-7 py-4 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#6D28D9]/25 inline-flex items-center gap-2.5 transition-all"
              >
                <span>{category.primaryCta}</span>
                <ArrowRight size={17} />
              </a>
              <a
                href="#category-services"
                className="px-7 py-4 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-slate-200/70 dark:hover:bg-white/15 text-[#0F172A] dark:text-white border border-[#E2E8F0] dark:border-white/15 font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all"
              >
                <span>{category.secondaryCta}</span>
              </a>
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
        </div>
      </section>

      {/* Services Inside This Category */}
      <section id="category-services" className="py-20 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Included Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Specialized {category.shortName} Solutions
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {childServices.map((svc, idx) => (
              <Reveal key={svc.id} delay={(idx % 3) * 0.08} className="flex">
                <Link
                  to={svc.path}
                  className="group w-full p-7 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 hover:border-[#6D28D9]/50 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-[#0F172A] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                      {svc.subtitle}
                    </p>
                    <ul className="space-y-1.5 pt-2">
                      {svc.includedSummary.slice(0, 3).map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs text-[#334155] dark:text-white/75">
                          <CheckCircle2 size={14} className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                    <span>View Service Details</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Reveal>
            ))}

            {categoryId === "optimization" && (
              <>
                <Reveal delay={0} className="flex">
                  <Link
                    to="/shopify-seo-sprint"
                    className="group w-full p-7 rounded-3xl bg-white dark:bg-navy border border-[#A21CAF]/35 dark:border-[#D946EF]/35 hover:border-[#A21CAF] dark:hover:border-[#D946EF] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#A21CAF]/10 dark:bg-[#D946EF]/15 text-[#A21CAF] dark:text-[#E879F9]">
                        Focused Action
                      </span>
                      <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">48-Hour Shopify SEO Sprint</h3>
                      <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                        Rapid technical SEO remediation covering metadata, schema checks, alt tags, and crawl cleanup.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#A21CAF] dark:text-[#E879F9]">
                      <span>Explore SEO Sprint</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </Reveal>
                <Reveal delay={0.08} className="flex">
                  <Link
                    to="/shopify-store-audit"
                    className="group w-full p-7 rounded-3xl bg-white dark:bg-navy border border-[#C2410C]/35 dark:border-[#FF8A70]/35 hover:border-[#C2410C] dark:hover:border-[#FF8A70] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#C2410C]/10 dark:bg-[#FF8A70]/15 text-[#C2410C] dark:text-[#FF8A70]">
                        Diagnostic Review
                      </span>
                      <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">Shopify Store Audit</h3>
                      <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                        Deep evaluation of storefront UX, technical SEO bottlenecks, and checkout clarity with prioritized recommendations.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#FF8A70]">
                      <span>Explore Store Audit</span>
                      <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </Reveal>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Strategic Overview, Audience & Visual */}
      <section className="py-20 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                How Sheun Hub Approaches {category.shortName}
              </h2>
              {category.overviewParagraphs.map((para) => (
                <p key={para} className="text-base text-[#475569] dark:text-white/75 leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {category.keyFocusAreas.map((focus) => (
                  <div key={focus.title} className="p-5 rounded-2xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 space-y-2">
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">{focus.title}</h3>
                    <p className="text-xs text-[#475569] dark:text-white/70 leading-relaxed">{focus.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="p-7 rounded-3xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 space-y-4">
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">Who This Is Built For</h3>
                <ul className="space-y-3">
                  {category.whoIsThisFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#334155] dark:text-white/80">
                      <CheckCircle2 size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ServiceVisualMockup visualType={category.visualType} />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-10">
          <Reveal className="max-w-3xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
              Execution Workflow
            </span>
            <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
              Five-Stage Implementation Process
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {category.processSteps.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.08} className="flex">
                <div className="w-full p-6 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-3 shadow-sm">
                  <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#6D28D9] text-white">
                    Stage {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] dark:text-white/70 leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {category.whySheunHub.map((reason, idx) => (
              <Reveal key={reason.title} delay={idx * 0.08} className="flex">
                <div className="w-full p-6 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#6D28D9] dark:text-[#A78BFA] font-bold text-sm">
                    <ShieldCheck size={17} />
                    <h3>{reason.title}</h3>
                  </div>
                  <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">{reason.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-4xl space-y-8">
          <Reveal>
            <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight text-center">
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

      {/* Enquiry Form */}
      <section id="category-enquiry-form" className="py-20 md:py-24 bg-[#F8FAFC] dark:bg-white/[0.02]">
        <div className="container mx-auto px-6 max-w-4xl">
          <ProjectEnquiryForm
            defaultService={`${category.name} (Category Overview)`}
            heading={`Discuss Your ${category.shortName} Project`}
            subheading="Share your current store link and project priorities. We respond directly within 1 business day."
            ctaLabel={category.primaryCta}
          />
        </div>
      </section>
    </PageWrapper>
  );
}
