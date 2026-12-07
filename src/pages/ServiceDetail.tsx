import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, Info, Layers, ShieldCheck, Video, AlertCircle } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import Reveal from "../components/motion/Reveal";
import ServiceVisualMockup from "../components/ServiceVisualMockup";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";
import { individualServices } from "../data/serviceArchitecture";

interface ServiceDetailProps {
  serviceId?: string;
}

export default function ServiceDetail({ serviceId }: ServiceDetailProps) {
  const params = useParams<{ id?: string; slug?: string }>();
  const resolvedId = serviceId || params.id || params.slug || "";
  const service = resolvedId ? individualServices[resolvedId] : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return (
      <PageWrapper
        title="Service Not Found | Sheun Hub"
        description="Explore Shopify migration, development, maintenance, optimization, and retention services from Sheun Hub."
        canonical="/services"
      >
        <section className="py-32 bg-[#FFFFFF] dark:bg-navy text-center px-6">
          <div className="max-w-xl mx-auto space-y-6">
            <h1 className="text-4xl font-extrabold text-[#0F172A] dark:text-white">Service Not Found</h1>
            <p className="text-[#475569] dark:text-white/70">
              The requested service page could not be located. Browse all five Shopify service categories below.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/services"
                className="px-6 py-3 rounded-full bg-[#6D28D9] text-white font-bold text-sm"
              >
                Explore All Services
              </Link>
              <Link
                to="/shopify-migration"
                className="px-6 py-3 rounded-full bg-[#F8FAFC] dark:bg-white/10 text-[#0F172A] dark:text-white font-bold text-sm border border-[#E2E8F0] dark:border-white/15"
              >
                Shopify Migration
              </Link>
            </div>
          </div>
        </section>
      </PageWrapper>
    );
  }

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": service.title,
      "provider": {
        "@type": "Organization",
        "name": "Sheun Hub",
        "url": "https://www.sheun.online"
      },
      "serviceType": service.categoryName,
      "description": service.metaDescription,
      "url": `https://www.sheun.online${service.path}`,
      "areaServed": ["United States", "United Kingdom", "Canada", "Australia", "Europe"]
    },
    ...(service.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": service.faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          }
        ]
      : [])
  ];

  return (
    <PageWrapper
      title={service.seoTitle}
      description={service.metaDescription}
      keywords={service.keywords}
      canonical={service.path}
      schema={schema}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: service.categoryName, path: service.categoryPath },
        { name: service.title, path: service.path }
      ]}
    >
      {/* 1. Breadcrumb & 2. Hero */}
      <section className="relative page-hero-padding pb-20 md:pb-24 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-[#6D28D9]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569] dark:text-white/60">
            <Link to="/" className="hover:text-[#6D28D9] dark:hover:text-white">Home</Link>
            <span>/</span>
            <Link to={service.categoryPath} className="hover:text-[#6D28D9] dark:hover:text-white">
              {service.categoryName}
            </Link>
            <span>/</span>
            <span className="text-[#6D28D9] dark:text-[#A78BFA]">{service.title}</span>
          </nav>

          <div className="max-w-4xl space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6D28D9]/10 border border-[#6D28D9]/25 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              {service.categoryName}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.1]">
              {service.h1}
            </h1>

            <p className="text-lg sm:text-xl text-[#475569] dark:text-white/75 leading-relaxed max-w-3xl">
              {service.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#service-quote-form"
                className="btn-shine px-7 py-4 rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#6D28D9]/25 inline-flex items-center gap-2.5 transition-all"
              >
                <span>{service.primaryCta}</span>
                <ArrowRight size={17} />
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-call-booking-modal"))}
                className="px-6 py-4 rounded-full bg-[#F8FAFC] dark:bg-white/10 hover:bg-slate-200/70 dark:hover:bg-white/15 text-[#0F172A] dark:text-white border border-[#E2E8F0] dark:border-white/15 font-bold text-sm uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <Video size={16} />
                <span>Book Free 30-Min Call</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problem & 4. Solution */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 md:p-10 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-5 shadow-sm">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">
                <AlertCircle size={15} />
                Common Challenges
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                {service.problemHeadline}
              </h2>
              <p className="text-base text-[#475569] dark:text-white/75 leading-relaxed">
                {service.problemSummary}
              </p>
              <ul className="space-y-3 pt-2">
                {service.problemPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-[#334155] dark:text-white/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 md:p-10 rounded-3xl bg-white dark:bg-navy border border-[#6D28D9]/25 space-y-5 shadow-sm">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                <ShieldCheck size={15} />
                The Sheun Hub Approach
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                {service.solutionHeadline}
              </h2>
              <p className="text-base text-[#475569] dark:text-white/75 leading-relaxed">
                {service.solutionSummary}
              </p>

              {/* 5. What Is Included */}
              <div className="pt-4 border-t border-[#E2E8F0] dark:border-white/10 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0F172A] dark:text-white">
                  What Is Included
                </p>
                <ul className="space-y-2.5">
                  {service.includedSummary.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm font-medium text-[#334155] dark:text-white/85">
                      <CheckCircle2 size={17} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Key Deliverables & 7. Business Benefits */}
      <section className="py-20 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-16">
          <div className="space-y-8">
            <Reveal className="max-w-3xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                Concrete Outputs
              </span>
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                Key Deliverables
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.deliverables.map((item, idx) => (
                <Reveal key={item.title} delay={(idx % 3) * 0.08} className="flex">
                  <div className="w-full p-6 rounded-3xl bg-[#F8FAFC] dark:bg-white/[0.04] border border-[#E2E8F0] dark:border-white/10 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-[#0F172A] dark:text-white font-bold text-base">
                      <Layers size={17} className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0" />
                      <h3>{item.title}</h3>
                    </div>
                    <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">{item.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <Reveal className="max-w-3xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                Merchant Impact
              </span>
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                Business Benefits
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.benefits.map((benefit, idx) => (
                <Reveal key={benefit.title} delay={idx * 0.08} className="flex">
                  <div className="w-full p-6 rounded-3xl bg-white dark:bg-white/[0.03] border border-[#E2E8F0] dark:border-white/10 space-y-2 shadow-sm">
                    <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">{benefit.title}</h3>
                    <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">{benefit.description || benefit.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Implementation Process & 9. Visual Mockup / Portfolio */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl space-y-14">
          <div className="space-y-8">
            <Reveal className="max-w-3xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                Workflow
              </span>
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
                How It Works
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {service.process.map((step, idx) => (
                <Reveal key={step.step} delay={idx * 0.08} className="flex">
                  <div className="w-full p-6 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 space-y-3 shadow-sm">
                    <span className="inline-block text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#6D28D9] text-white">
                      Step {step.step}
                    </span>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white leading-snug">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-white/70 leading-relaxed">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <ServiceVisualMockup visualType={service.visualType} caption={service.visualCaption} />

          {service.portfolioPreview && (
            <div className="rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#A78BFA]">
                  Storefront Example
                </span>
                <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                  {service.portfolioPreview.title}
                </h3>
                <p className="text-sm text-[#475569] dark:text-white/75 leading-relaxed">
                  {service.portfolioPreview.subtitle}
                </p>
                <Link
                  to={service.portfolioPreview.link}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#6D28D9] dark:text-[#A78BFA] hover:underline"
                >
                  <span>Inspect Storefront Portfolio</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
              <div className="lg:col-span-7">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2E8F0] dark:border-white/10 bg-[#F8FAFC] dark:bg-white/5">
                  <img
                    src={service.portfolioPreview.image}
                    alt={`${service.portfolioPreview.title} preview`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {service.limitationsNote && (
            <div className="p-6 rounded-2xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 flex items-start gap-3.5">
              <Info size={19} className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                  Scope & Technical Limitations Note
                </p>
                <p className="text-sm text-[#475569] dark:text-white/75 leading-relaxed">
                  {service.limitationsNote}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-20 bg-[#FFFFFF] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10">
          <div className="container mx-auto px-6 max-w-4xl space-y-8">
            <Reveal>
              <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight text-center">
                Frequently Asked Questions
              </h2>
            </Reveal>
            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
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
      )}

      {/* 11. Related Services & Internal Links */}
      {service.relatedServices.length > 0 && (
        <section className="py-16 bg-[#F8FAFC] dark:bg-white/[0.02] border-b border-[#E2E8F0] dark:border-white/10">
          <div className="container mx-auto px-6 max-w-7xl space-y-8">
            <Reveal className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">Related Services & Next Steps</h2>
              <Link
                to={service.categoryPath}
                className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA] hover:underline inline-flex items-center gap-1.5"
              >
                Back to {service.categoryName} <ArrowRight size={14} />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.relatedServices.map((rel, idx) => (
                <Reveal key={rel.path} delay={(idx % 3) * 0.08} className="flex">
                  <Link
                    to={rel.path}
                    className="group w-full p-6 rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 hover:border-[#6D28D9]/50 transition-all flex flex-col justify-between space-y-4 shadow-sm"
                  >
                    <div className="space-y-2.5">
                      {rel.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#6D28D9]/10 text-[#6D28D9] dark:text-[#A78BFA]">
                          {rel.badge}
                        </span>
                      )}
                      <h3 className="text-lg font-bold text-[#0F172A] dark:text-white group-hover:text-[#6D28D9] dark:group-hover:text-[#A78BFA] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] dark:text-white/70 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
                      <span>Explore</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. Adaptive CTA Enquiry Form */}
      <section id="service-quote-form" className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-navy">
        <div className="container mx-auto px-6 max-w-4xl">
          <ProjectEnquiryForm
            defaultService={service.title}
            heading={`Request a Quote for ${service.title}`}
            subheading="Provide your store link, region, and project requirements. We respond directly within 1 business day."
            ctaLabel={service.primaryCta}
          />
        </div>
      </section>
    </PageWrapper>
  );
}
