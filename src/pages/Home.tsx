import { motion } from "framer-motion";
import { ArrowRight, Star, ShoppingBag, Globe, CheckCircle2, Layout, RefreshCw, ShoppingCart, ExternalLink, Zap, Code2, Rocket, MessageSquare, Send, ChevronDown, TrendingUp, Target, AlertCircle, BarChart3, AlertTriangle, ShieldCheck, Lock, Layers, Wrench, X } from "lucide-react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import { useState, FormEvent, lazy } from "react";
import { AnimatePresence } from "framer-motion";
import { openCalendlyPopup } from "../lib/utils";
import ScrollReveal from "../components/ScrollReveal";
import { TiltCard } from "../components/TiltCard";
import { IntersectionWrapper } from "../components/IntersectionBoundary";
import { GmailIcon, LinkedInIcon, UpworkIcon } from "../components/icons/SocialIcons";
import ServiceVisualMockup from "../components/ServiceVisualMockup";
import { WordRotator } from "../components/WordRotator";
import { serviceCategories, platformMigrations } from "../data/serviceArchitecture";
import { submitWeb3Form, isValidEmail, isLikelyValidUrl, trackFormConversion } from "../lib/formSubmit";

const Shopify3DEngine = lazy(() => import("../components/Shopify3DEngine"));
const ImpactMetrics = lazy(() => import("../components/ImpactMetrics").then(m => ({ default: m.ImpactMetrics })));

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactFormError, setContactFormError] = useState("");

  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribeSuccess, setIsSubscribeSuccess] = useState(false);
  const [emailErrorSubscribe, setEmailErrorSubscribe] = useState("");

  const [isRequestingPlan, setIsRequestingPlan] = useState(false);
  const [planRequested, setPlanRequested] = useState(false);
  const [planErrors, setPlanErrors] = useState<Record<string, string>>({});
  const [planFormError, setPlanFormError] = useState("");

  const handlePlanRequest = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isRequestingPlan) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const storeUrl = ((formData.get("store_url") as string) || "").trim();

    const newErrors: Record<string, string> = {};
    if (name.length < 2) {
      newErrors.name = "Please enter your name.";
    }
    if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!isLikelyValidUrl(storeUrl)) {
      newErrors.store_url = "Please enter your store URL (e.g. yourstore.com).";
    }

    setPlanErrors(newErrors);
    setPlanFormError("");
    if (Object.keys(newErrors).length > 0) return;

    setIsRequestingPlan(true);

    const submissionDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });

    const formattedMessage = `NEW FREE GROWTH PLAN REQUEST - SHEUN HUB\n\nName: ${name}\nEmail Address: ${email}\nStore URL: ${storeUrl}\nSubmission Date: ${submissionDate}`;

    const result = await submitWeb3Form({
      subject: `New Growth Plan Request - ${name}`,
      fromName: "Sheun Hub Growth Plan",
      name,
      email,
      message: formattedMessage,
      fields: {
        store_url: storeUrl
      }
    });

    setIsRequestingPlan(false);

    if (result.success) {
      setPlanRequested(true);
      form.reset();
      trackFormConversion();
    } else {
      setPlanFormError(result.message);
    }
  };

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubscribing) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = ((formData.get("email") as string) || "").trim();

    if (!isValidEmail(email)) {
      setEmailErrorSubscribe("Please enter a valid email address.");
      return;
    }
    setEmailErrorSubscribe("");
    setIsSubscribing(true);

    const result = await submitWeb3Form({
      subject: "New Newsletter Subscriber",
      fromName: "Sheun Hub Newsletter",
      name: "Newsletter Subscriber",
      email,
      message: `NEW NEWSLETTER SUBSCRIBER - SHEUN HUB\n\nEmail Address: ${email}`
    });

    setIsSubscribing(false);

    if (result.success) {
      setIsSubscribeSuccess(true);
      form.reset();
      setTimeout(() => setIsSubscribeSuccess(false), 6000);
    } else {
      setEmailErrorSubscribe(result.message);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = ((formData.get("name") as string) || "").trim();
    const email = ((formData.get("email") as string) || "").trim();
    const websiteUrl = ((formData.get("website_url") as string) || "").trim();
    const serviceRequired = ((formData.get("service_required") as string) || "").trim();
    const projectDescription = ((formData.get("message") as string) || "").trim();

    const newErrors: Record<string, string> = {};
    if (name.length < 2) {
      newErrors.name = "Please enter your full name.";
    }
    if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (projectDescription.length < 10) {
      newErrors.message = "Please provide a brief description of your project (at least 10 characters).";
    }

    setContactErrors(newErrors);
    setContactFormError("");
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);

    const submissionDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });

    const formattedMessage = `NEW HOMEPAGE PROJECT ENQUIRY - SHEUN HUB\n\nName: ${name}\nEmail Address: ${email}\nWebsite URL: ${websiteUrl || "Not provided"}\nService Required: ${serviceRequired}\nSubmission Date: ${submissionDate}\n\nProject Description:\n${projectDescription}`;

    const result = await submitWeb3Form({
      subject: `New Project Enquiry: ${serviceRequired || "Shopify"} - ${name}`,
      fromName: "Sheun Hub Homepage Enquiry",
      name,
      email,
      message: formattedMessage,
      fields: {
        website_url: websiteUrl || "Not provided",
        service_required: serviceRequired
      }
    });

    setIsSubmitting(false);

    if (result.success) {
      setIsSuccess(true);
      form.reset();
      trackFormConversion();
    } else {
      setContactFormError(result.message);
    }
  };

  return (
    <PageWrapper 
      title="Shopify Development & E-Commerce Growth | Sheun Hub" 
      description="Sheun Hub helps businesses build, migrate, optimize, and grow their Shopify stores with custom development, Shopify SEO, store optimization, and ongoing support."
      keywords="Shopify Development, E-Commerce Growth, Shopify Migration, Shopify SEO, Store Optimization, Custom Liquid Developer, Sheun Hub"
      canonical="/"
      schema={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Sheun Hub",
        "description": "Sheun Hub helps businesses build, migrate, optimize, and grow their Shopify stores with custom development, Shopify SEO, store optimization, and platform migrations.",
        "url": "https://www.sheun.online",
        "email": "sheunhost@gmail.com",
        "areaServed": ["US", "GB", "CA", "AU", "EU"],
        "knowsAbout": [
          "Shopify Development",
          "E-Commerce Growth",
          "Shopify SEO",
          "Shopify Migration",
          "E-Commerce Marketing"
        ],
        "serviceType": [
          "Shopify Development & Growth",
          "Shopify Development & SEO",
          "Shopify Development & Migration",
          "Shopify Development & Marketing"
        ],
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
      }}
    >
      {/* Hero Section */}
      <section className="relative flex items-center pt-24 md:pt-36 pb-14 md:pb-24 bg-navy-gradient overflow-hidden">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:block z-20">
          <div className="flex flex-col items-center gap-8">
            <div className="w-px h-24 bg-[#8B5CF6]/30" />
            <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-bold uppercase tracking-[0.12em] md:tracking-[0.4em] text-white/75">
              Sheun Hub · Shopify Partner
            </span>
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#6D28D9]/20 rounded-full blur-[160px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#D946EF]/15 rounded-full blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 w-[35%] h-[35%] bg-[#FF6B4A]/10 rounded-full blur-[180px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#8B5CF6_1px,_transparent_1px)] bg-[size:60px_60px] opacity-[0.03]" />
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 md:space-y-10">
            <div className="space-y-6 md:space-y-8">
              <h1 className="hero-h1 font-bold text-white tracking-tight text-balance">
                Shopify Development &amp;{" "}
                <WordRotator
                  words={["Growth", "SEO", "Migration", "Marketing"]}
                  interval={5000}
                  wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A5C] via-[#E879F9] to-[#A78BFA]"
                />
              </h1>

              <p className="text-white/80 text-lg md:text-2xl max-w-2xl leading-relaxed font-light font-serif italic">
                Sheun Hub helps businesses build, migrate, optimize, and grow their Shopify stores through custom development, technical Shopify SEO, store optimization, and reliable support.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                {[
                  { title: "Store Development", desc: "Online Store 2.0 themes, custom Liquid sections, Shopify Plus & app integrations.", path: "/shopify-development", color: "#A78BFA", border: "hover:border-[#A78BFA]/50" },
                  { title: "SEO & Optimization", desc: "Technical Shopify SEO, Core Web Vitals speed cleanup, and conversion UX.", path: "/shopify-optimization", color: "#F0ABFC", border: "hover:border-[#F0ABFC]/50" },
                  { title: "Shopify Migration", desc: "Structured moves from WooCommerce, Wix, WordPress, Squarespace & Etsy.", path: "/shopify-migration", color: "#FF8A70", border: "hover:border-[#FF8A70]/50" }
                ].map((item, i) => (
                  <Link key={i} to={item.path} className="block h-full group">
                    <TiltCard depth={20}>
                      <div className={`bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 ${item.border} p-5 rounded-2xl h-full backdrop-blur-sm shadow-xl transition-all`}>
                        <div style={{ color: item.color }} className="text-xs font-bold uppercase tracking-widest mb-1.5">{item.title}</div>
                        <p className="text-white/85 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </TiltCard>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <Link 
                to="/services" 
                className="w-full sm:w-auto bg-gradient-to-r from-[#C2410C] via-[#A21CAF] to-[#6D28D9] text-white hover:brightness-110 px-8 md:px-10 py-4 rounded-full font-bold text-base md:text-lg hover:scale-105 transition-all duration-500 shadow-xl shadow-[#A21CAF]/25 flex items-center justify-center gap-3 text-center min-h-[48px]"
              >
                Explore Our Services <ArrowRight size={20} />
              </Link>
              <a 
                href="#contact" 
                className="w-full sm:w-auto bg-white/5 hover:bg-white/15 text-white font-bold hover:text-[#F0ABFC] transition-all flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 border border-white/35 hover:border-white/60 rounded-full text-center"
              >
                Let's Discuss Your Project
              </a>
              <Link to="/portfolio" className="w-full sm:w-auto text-white/90 hover:text-white px-4 py-3 rounded-full font-bold text-sm md:text-base transition-all flex items-center justify-center gap-3 group text-center min-h-[48px]">
                View Our Portfolio <div className="w-8 h-px bg-white/35 group-hover:w-14 group-hover:bg-[#FF8A70] transition-all duration-500" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
              {[
                { label: "Core Focus", value: "Shopify Dev" },
                { label: "Growth Engine", value: "SEO & Speed" },
                { label: "Platform Moves", value: "Migrations" },
                { label: "Response Window", value: "24 Hours" },
              ].map((pillar, i) => (
                <div key={i} className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/75">{pillar.label}</p>
                  <p className="text-lg md:text-xl font-bold text-white tracking-tight">{pillar.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[520px] lg:h-[680px] flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl overflow-hidden group">
              <img 
                src="/hero-mockup.webp"
                srcSet="/hero-mockup-mobile.webp 380w, /hero-mockup.webp 448w"
                sizes="(max-width: 768px) 380px, 448px" 
                alt="Sheun Hub Shopify Store Architecture Preview" 
                width="448"
                height="560"
                fetchPriority="high"
                loading="eager" 
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 space-y-4 z-20 pointer-events-auto">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF8A70]">
                    Shopify Partner Studio
                  </span>
                  <h2 className="text-white font-bold text-2xl sm:text-3xl tracking-tight leading-tight mt-1">
                    Built for E-Commerce <br />Growth.
                  </h2>
                  <p className="text-white/85 text-sm font-serif italic mt-1">
                    Custom Liquid development, store optimization, SEO &amp; platform migrations.
                  </p>
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-white/15">
                  <div className="flex gap-3">
                    <a href="https://www.linkedin.com/in/sheun-hub-26b876321" target="_blank" rel="noopener noreferrer" className="group p-2 bg-white/10 hover:bg-[#6D28D9] rounded-full text-[#7DD3FC] hover:text-white transition-all flex items-center justify-center overflow-hidden" aria-label="LinkedIn profile">
                      <LinkedInIcon className="w-4 h-4" />
                    </a>
                    <a href="https://www.upwork.com/freelancers/~017eb19011cd354946" target="_blank" rel="noopener noreferrer" className="group p-2 bg-white/10 hover:bg-[#6D28D9] rounded-full text-[#4ADE80] hover:text-white transition-all flex items-center justify-center overflow-hidden" aria-label="Upwork profile">
                      <UpworkIcon className="w-4 h-4" />
                    </a>
                    <a href="mailto:sheunhost@gmail.com" className="group p-2 bg-white/10 hover:bg-[#6D28D9] rounded-full text-[#FCA5A5] hover:text-white transition-all flex items-center justify-center overflow-hidden" aria-label="Email Sheun Hub">
                      <GmailIcon className="w-4 h-4" />
                    </a>
                  </div>
                  <Link to="/portfolio" className="text-[11px] font-mono text-cyan-200 bg-cyan-950/80 border border-cyan-400/35 px-3 py-1.5 rounded-lg hover:bg-cyan-900 hover:text-white transition-colors">
                    View Our Portfolio
                  </Link>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-4 w-56 h-44 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-1 hidden sm:block z-30 pointer-events-none">
              <div className="w-full h-full rounded-3xl bg-navy/85 flex flex-col items-center justify-center gap-3 border border-white/5 p-4 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF6B4A]/20 via-[#D946EF]/20 to-[#6D28D9]/20 rounded-2xl flex items-center justify-center text-[#FF6B4A]">
                  <Code2 size={24} />
                </div>
                <div>
                  <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#8B5CF6] font-bold text-lg tracking-tight">Shopify OS 2.0</p>
                  <p className="text-white/60 text-[10px] uppercase font-bold tracking-[0.2em] mt-0.5">Dev · SEO · Migration</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 opacity-60">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#FF6B4A] via-[#D946EF] to-transparent" />
        </div>
      </section>

      {/* Capability Standards Bar */}
      <section className="py-12 bg-[#F8FAFC] dark:bg-navy border-b border-[#E2E8F0] dark:border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />
        <div className="absolute inset-0 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 dark:opacity-10 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Shopify Partner", sub: "Registered Store Builder", icon: ShieldCheck, iconStyle: "bg-[#6D28D9]/10 dark:bg-[#8B5CF6]/20 text-[#6D28D9] dark:text-[#C4B5FD]" },
              { label: "Custom Development", sub: "Online Store 2.0 & Liquid", icon: Code2, iconStyle: "bg-[#7C3AED]/10 dark:bg-[#A78BFA]/20 text-[#6D28D9] dark:text-[#C4B5FD]" },
              { label: "SEO & Optimization", sub: "Speed, Schema & CRO UX", icon: Globe, iconStyle: "bg-[#A21CAF]/10 dark:bg-[#D946EF]/20 text-[#A21CAF] dark:text-[#F0ABFC]" },
              { label: "Platform Migrations", sub: "Woo, Wix, WP, Squarespace, Etsy", icon: RefreshCw, iconStyle: "bg-[#C2410C]/10 dark:bg-[#FF6B4A]/20 text-[#C2410C] dark:text-[#FF8A70]" }
            ].map((badge, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.05)] transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${badge.iconStyle}`}>
                  <badge.icon size={22} />
                </div>
                <div>
                  <div className="font-bold text-[#0F172A] dark:text-white text-sm leading-tight font-sans">{badge.label}</div>
                  <p className="text-[11px] text-[#475569] dark:text-white/80 font-medium mt-0.5">{badge.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Progressive 3D Shopify Performance Engine */}
      <IntersectionWrapper fallback={<div className="h-48 bg-navy/5" />}>
        <Shopify3DEngine />
      </IntersectionWrapper>

      {/* Pain Points Section */}
      <ScrollReveal>
        <section className="py-28 bg-[#FFFFFF] dark:bg-navy relative overflow-hidden border-b border-[#E2E8F0] dark:border-white/10">
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#6D28D9]/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F020_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F020_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10"></div>

          <div className="container mx-auto px-6 max-w-7xl">
            <div className="max-w-4xl mx-auto text-center mb-20 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F4F5] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-white/80 mb-2">
                <AlertTriangle size={14} className="text-[#F59E0B]" />
                Common Store Bottlenecks
              </div>
              <h2 className="section-h2 font-bold text-navy dark:text-white tracking-tight">
                Is your online store <br />
                <span className="text-[#6D28D9] dark:text-[#A78BFA] underline decoration-[#6D28D9]/25 dark:decoration-[#A78BFA]/30 underline-offset-8 italic font-serif font-light">holding back growth?</span>
              </h2>
              <p className="text-[#475569] dark:text-white/75 text-lg sm:text-xl font-serif italic max-w-2xl mx-auto leading-relaxed">
                From slow theme code and low conversion rates to legacy platform constraints, technical friction quietly costs brands sales every day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { 
                  title: "Slow Storefront Performance.", 
                  desc: "Unoptimized images, leftover app scripts, and heavy Liquid templates increase page weight and frustrate mobile shoppers before they reach checkout.",
                  icon: Zap,
                  iconStyle: "bg-[#6D28D9]/10 dark:bg-[#8B5CF6]/20 text-[#6D28D9] dark:text-[#C4B5FD]",
                  tag: "Core Web Vitals",
                },
                { 
                  title: "Traffic That Doesn't Convert.", 
                  desc: "Weak product page hierarchy, missing trust signals, and unclear mobile cart flows leak high-intent visitors from ads and organic search.",
                  icon: TrendingUp,
                  iconStyle: "bg-[#A21CAF]/10 dark:bg-[#D946EF]/20 text-[#A21CAF] dark:text-[#F0ABFC]",
                  tag: "CRO & Growth",
                },
                { 
                  title: "Broken Layouts & App Conflicts.", 
                  desc: "Conflicting third-party snippets, misaligned variant selectors, or fragile theme customizations undermine buyer trust and stall releases.",
                  icon: AlertCircle,
                  iconStyle: "bg-[#DC2626]/10 dark:bg-[#EF4444]/20 text-[#DC2626] dark:text-[#FCA5A5]",
                  tag: "Maintenance & QA",
                },
                { 
                  title: "Outgrown Legacy Platforms.", 
                  desc: "Plugin updates and hosting overhead on WooCommerce, Wix, Squarespace, WordPress, or Etsy slow down brands ready to scale on Shopify.",
                  icon: RefreshCw,
                  iconStyle: "bg-[#C2410C]/10 dark:bg-[#FF6B4A]/20 text-[#C2410C] dark:text-[#FF8A70]",
                  tag: "Store Migration",
                }
              ].map((point, i) => (
                <div 
                  key={i} 
                  className="p-8 sm:p-10 bg-white dark:bg-white/5 rounded-3xl border border-[#E2E8F0] dark:border-white/10 shadow-[0_2px_12px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_-15px_rgba(9,9,11,0.08)] transition-all space-y-6 relative overflow-hidden"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${point.iconStyle}`}>
                      <point.icon size={26} />
                    </div>
                    <span className="text-[11px] font-bold text-[#0F172A] dark:text-white font-mono uppercase tracking-wider bg-navy/5 dark:bg-white/10 border border-navy/10 dark:border-white/15 px-3 py-1 rounded-full">
                      {point.tag}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight">{point.title}</h3>
                    <p className="text-[#475569] dark:text-white/80 text-sm leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

    <ScrollReveal>
        <section className="py-32 bg-white dark:bg-navy relative overflow-hidden border-y border-navy/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-6">
              <p className="text-[#6D28D9] dark:text-[#A78BFA] text-[10px] font-bold uppercase tracking-[0.3em]">Free Strategy Plan</p>
              <h2 className="text-4xl md:text-6xl font-bold text-navy dark:text-white tracking-tight">
                Scale Your <span className="italic font-serif font-light text-[#475569] dark:text-white/75">Sales</span>.
              </h2>
              <p className="text-[#334155] dark:text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                Enter your store details below and I will personally review your site and send you a custom, 3-step action plan to increase your conversion rate.
              </p>
            </div>

            <div className="bg-light dark:bg-white/5 p-8 md:p-12 rounded-3xl shadow-xl border border-navy/5 dark:border-white/10 relative overflow-hidden">
              {/* Top Wall 3-Color Gradient Separator */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />
              {!planRequested ? (
                <form onSubmit={handlePlanRequest} noValidate className="space-y-6">
                  {planFormError && (
                    <div role="alert" className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-sm font-medium flex items-start gap-2.5">
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{planFormError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="plan-name" className="text-sm font-bold text-navy dark:text-white ml-4">Your Name *</label>
                      <input 
                        id="plan-name"
                        type="text" name="name" 
                        required
                        aria-invalid={Boolean(planErrors.name)}
                        onChange={() => {
                          if (planErrors.name) setPlanErrors(prev => ({ ...prev, name: "" }));
                          if (planFormError) setPlanFormError("");
                        }}
                        placeholder="John Doe" 
                        className={`w-full bg-white dark:bg-white/10 border-2 ${planErrors.name ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-full py-4 px-6 focus:border-[#8B5CF6] outline-none transition-all text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                      />
                      {planErrors.name && <p className="text-red-600 dark:text-red-400 text-xs ml-4">{planErrors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="plan-email" className="text-sm font-bold text-navy dark:text-white ml-4">Email Address *</label>
                      <input 
                        id="plan-email"
                        type="email" 
                        name="email" 
                        required
                        aria-invalid={Boolean(planErrors.email)}
                        onChange={() => {
                          if (planErrors.email) setPlanErrors(prev => ({ ...prev, email: "" }));
                          if (planFormError) setPlanFormError("");
                        }}
                        placeholder="john@example.com" 
                        className={`w-full bg-white dark:bg-white/10 border-2 ${planErrors.email ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-full py-4 px-6 focus:border-[#8B5CF6] outline-none transition-all text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                      />
                      {planErrors.email && <p className="text-red-600 dark:text-red-400 text-xs ml-4">{planErrors.email}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="plan-store-url" className="text-sm font-bold text-navy dark:text-white ml-4">Store URL *</label>
                    <input 
                      id="plan-store-url"
                      type="text" 
                      name="store_url" 
                      required
                      aria-invalid={Boolean(planErrors.store_url)}
                      onChange={() => {
                        if (planErrors.store_url) setPlanErrors(prev => ({ ...prev, store_url: "" }));
                        if (planFormError) setPlanFormError("");
                      }}
                      placeholder="yourstore.com" 
                      className={`w-full bg-white dark:bg-white/10 border-2 ${planErrors.store_url ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-full py-4 px-6 focus:border-[#8B5CF6] outline-none transition-all text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                    />
                    {planErrors.store_url && <p className="text-red-600 dark:text-red-400 text-xs ml-4">{planErrors.store_url}</p>}
                  </div>
                  <button 
                    type="submit"
                    disabled={isRequestingPlan}
                    className="w-full bg-gradient-to-r from-[#C2410C] via-[#A21CAF] to-[#6D28D9] text-white py-5 rounded-full font-bold text-lg hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center gap-3 shadow-lg shadow-[#A21CAF]/25 cursor-pointer"
                  >
                    {isRequestingPlan ? (
                      <>
                        <RefreshCw className="animate-spin" size={20} />
                        Creating your request...
                      </>
                    ) : (
                      <>
                        <Zap size={20} />
                        Get My Free Growth Plan
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-[#475569] dark:text-white/75 mt-4 flex justify-center items-center gap-2">
                    <Lock size={12} /> 100% Secure. No spam, ever.
                  </p>
                </form>
              ) : (
                <div className="text-center space-y-6 py-12">
                  <div className="w-20 h-20 bg-[#6D28D9]/20 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} className="text-[#6D28D9] dark:text-[#A78BFA]" />
                  </div>
                  <h3 className="text-3xl font-bold text-navy dark:text-white tracking-tight">Congratulations! Request Received!</h3>
                  <p className="text-[#334155] dark:text-white/80 text-lg max-w-md mx-auto leading-relaxed">
                    Your form was submitted. You will receive a message with further steps from <span className="font-bold">sheunhost@gmail.com</span> shortly. We will review your store and email your custom Growth Plan within 24-48 hours. Let's scale your brand!
                  </p>
                  <button
                    type="button"
                    onClick={() => setPlanRequested(false)}
                    className="text-navy dark:text-white font-bold border-b-2 border-[#6D28D9] dark:border-[#A78BFA] pb-1 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors cursor-pointer"
                  >
                    Submit another store
                  </button>
                </div>
              )}
            </div>
            
            <div className="bg-navy p-10 md:p-16 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-10 translate-y-6 relative overflow-hidden border border-white/10">
               {/* Pool Wall Top Rim */}
               <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <TrendingUp size={150} className="text-[#8B5CF6]" />
               </div>
              <div className="space-y-4 text-center md:text-left relative z-10">
                <h3 className="text-3xl font-bold text-white tracking-tight">Want to talk directly?</h3>
                <p className="text-white/80 text-lg max-w-lg font-serif italic">
                  Book a free 30-minute consultation to discuss your migration scope, custom build, or technical store fixes.
                </p>
              </div>
              <button onClick={openCalendlyPopup} className="shrink-0 relative z-10 bg-[#C2410C] hover:bg-[#9A3412] text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl shadow-[#C2410C]/30 flex items-center gap-3 w-full md:w-auto justify-center cursor-pointer">
                Book Free 30-Min Call <ArrowRight size={20} />
              </button>
            </div>

          </div>
        </div>
      </section>
    </ScrollReveal>

    <IntersectionWrapper fallback={<div className="h-64 bg-navy/5" />}>
      <ImpactMetrics />
    </IntersectionWrapper>

    {/* Credibility & Comparison Section */}
    <ScrollReveal>
      <section className="py-32 bg-white dark:bg-navy relative overflow-hidden border-b border-[#E2E8F0] dark:border-white/10">
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F015_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F015_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none -z-10"></div>
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[#6D28D9]/5 rounded-full blur-[140px] pointer-events-none -translate-x-1/2 -translate-y-1/2 -z-10"></div>

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F4F5] dark:bg-white/10 border border-[#E2E8F0] dark:border-white/10 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-white mb-2">
              The Comparison
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-navy dark:text-white tracking-tighter">
              Why brands choose <br />
              <span className="text-[#6D28D9] dark:text-[#A78BFA] underline decoration-[#6D28D9]/25 dark:decoration-[#A78BFA]/30 underline-offset-8 italic font-serif font-light">Sheun Hub over Agencies.</span>
            </h2>
            <p className="text-[#475569] dark:text-white/75 text-lg sm:text-xl font-serif italic leading-relaxed">
              Finding the "best Shopify developer" shouldn't mean paying agency overheads or gambling on cheap, unreliable freelancers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* Cheap Freelancer */}
            <div className="p-8 sm:p-10 rounded-3xl border border-[#CBD5E1] dark:border-white/15 bg-[#F8FAFC] dark:bg-white/[0.04] space-y-8 flex flex-col hover:border-red-300 dark:hover:border-red-500/40 transition-all duration-300">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#475569] dark:text-white/70">Option 01</span>
                <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight">Generic Freelancer</h3>
                <p className="text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-widest">Low Cost, High Risk</p>
              </div>
              <ul className="space-y-4 flex-grow border-t border-[#E2E8F0] dark:border-white/10 pt-6">
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Struggles with communication, frequently misinterpreting complex requirements leading to costly re-dos.
                </li>
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Relies on generic, bloated templates that fail to capture your unique brand identity or build trust.
                </li>
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Plagued by unreliable timelines, sudden disappearances, and a lack of professional accountability.
                </li>
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Focuses solely on getting the code working without any understanding of what actually drives sales.
                </li>
              </ul>
              <div className="pt-6 border-t border-[#E2E8F0] dark:border-white/10">
                <p className="text-[#475569] dark:text-white/75 font-bold text-xs uppercase tracking-wider">Hidden Cost: <span className="text-red-600 dark:text-red-400 font-mono">Broken Stores</span></p>
              </div>
            </div>

            {/* Sheun Hub (The Expert) */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#09090b] text-white space-y-8 flex flex-col relative shadow-[0_20px_50px_rgba(0,0,0,0.15)] lg:scale-105 z-10 border border-[#8B5CF6]/40">
              {/* Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#6D28D9] text-white text-[10px] font-bold uppercase tracking-[0.25em] px-6 py-2 rounded-full shadow-lg">
                Most Reliable Choice
              </div>
              {/* Internal dotted background decoration */}
              <div className="absolute inset-0 bg-[radial-gradient(rgba(139,92,246,0.15)_1px,transparent_1px)] bg-[size:16px_16px] rounded-3xl pointer-events-none"></div>

              <div className="space-y-2 relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#A78BFA]">Partner Option</span>
                <h3 className="text-3xl font-bold text-white tracking-tight">Sheun Hub</h3>
                <p className="text-[#A78BFA] text-xs font-bold uppercase tracking-widest">Professional Shopify Partner</p>
              </div>
              <ul className="space-y-4 flex-grow border-t border-white/10 pt-6 relative z-10">
                <li className="flex items-start gap-3 text-white/90 text-sm leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#A78BFA] shrink-0 mt-0.5" />
                  Work directly with a dedicated Shopify specialist, ensuring no details are lost in translation.
                </li>
                <li className="flex items-start gap-3 text-white/90 text-sm leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#A78BFA] shrink-0 mt-0.5" />
                  Bespoke, lightweight Liquid code built from the ground up for maximum speed and technical SEO.
                </li>
                <li className="flex items-start gap-3 text-white/90 text-sm leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#A78BFA] shrink-0 mt-0.5" />
                  Every technical decision is driven by conversion psychology, ROI, and commercial growth metrics.
                </li>
                <li className="flex items-start gap-3 text-white/90 text-sm leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#A78BFA] shrink-0 mt-0.5" />
                  Clear, upfront project pricing that eliminates the hidden fees and bloated overhead of traditional agencies.
                </li>
                <li className="flex items-start gap-3 text-white/90 text-sm leading-relaxed">
                  <CheckCircle2 size={18} className="text-[#A78BFA] shrink-0 mt-0.5" />
                  Experience highly proactive, crystal-clear communication and rapid feedback loops throughout the project.
                </li>
              </ul>
              <div className="pt-6 border-t border-white/10 relative z-10">
                <p className="text-white/85 font-bold text-xs uppercase tracking-wider">Result: <span className="text-[#A78BFA] font-mono">Profitable Scaled Store</span></p>
              </div>
            </div>

            {/* Big Agency */}
            <div className="p-8 sm:p-10 rounded-3xl border border-[#CBD5E1] dark:border-white/15 bg-[#F8FAFC] dark:bg-white/[0.04] space-y-8 flex flex-col hover:border-red-300 dark:hover:border-red-500/40 transition-all duration-300">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#475569] dark:text-white/70">Option 02</span>
                <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white tracking-tight">Big Digital Agency</h3>
                <p className="text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-widest">High Cost, Low Attention</p>
              </div>
              <ul className="space-y-4 flex-grow border-t border-[#E2E8F0] dark:border-white/10 pt-6">
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Forces you into massive minimum engagement fees and insists on locking you into long-term retainers.
                </li>
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Quietly outsources the actual execution of your project to inexperienced junior developers or interns.
                </li>
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Stifles progress with overwhelming bureaucracy, account managers, and slow support-ticket systems.
                </li>
                <li className="flex items-start gap-3 text-[#475569] dark:text-white/80 text-sm leading-relaxed">
                  <X size={18} className="text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  Treats your ambitious brand as just another number in their massive queue rather than a strategic partner.
                </li>
              </ul>
              <div className="pt-6 border-t border-[#E2E8F0] dark:border-white/10">
                <p className="text-[#475569] dark:text-white/75 font-bold text-xs uppercase tracking-wider">Hidden Cost: <span className="text-red-600 dark:text-red-400 font-mono">Inefficiency</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* Five-Category Service Architecture Showcase */}
    <ScrollReveal>
      <section className="py-28 bg-navy-gradient relative" id="services">
        <div className="container mx-auto px-6 max-w-7xl space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-5">
              <p className="text-[#FF8A70] text-[10px] font-bold uppercase tracking-[0.4em]">Shopify Solutions</p>
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none">
                Development, Growth &amp; <br />
                <span className="italic font-serif font-light text-white/75">Store Solutions.</span>
              </h2>
              <p className="text-white/80 max-w-2xl text-lg leading-relaxed">
                Complete technical capabilities spanning Shopify development, SEO and conversion optimization, maintenance, customer retention, and structured platform migrations.
              </p>
            </div>
            <Link to="/services" className="group flex items-center gap-4 text-white hover:text-[#F0ABFC] font-bold text-lg shrink-0 transition-colors">
              Explore All 5 Categories <div className="w-12 h-12 rounded-full bg-white/5 border border-white/35 flex items-center justify-center group-hover:bg-[#6D28D9] group-hover:border-[#6D28D9] group-hover:text-white transition-all">
                <ArrowRight size={20} />
              </div>
            </Link>
          </div>

          {/* Category 1: Shopify Migration Card */}
          <div className="p-8 md:p-12 rounded-3xl bg-white/[0.06] border border-white/15 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#FF8A70]/15 text-[#FF8A70] border border-[#FF8A70]/35">
                  <RefreshCw size={12} /> Platform Migration Service
                </span>
                <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Structured Shopify Store Migrations
                </h3>
                <p className="text-white/85 leading-relaxed">
                  Move your catalog, collections, customers, supported orders, pages, and SEO metadata to Shopify with mapped 301 redirects and structured pre-launch checks.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/shopify-migration"
                    className="bg-[#C2410C] hover:bg-[#9A3412] text-white px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all shadow-lg shadow-[#C2410C]/25"
                  >
                    Explore Migration Services <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/apply?service=woocommerce-to-shopify"
                    className="bg-white/5 border border-white/30 text-white hover:bg-white/15 hover:border-white/60 px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-all"
                  >
                    Request Migration Quote
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {platformMigrations.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className="p-4 rounded-2xl bg-[#0B1120] border border-white/15 hover:border-[#FF8A70]/70 hover:bg-white/10 transition-all group flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-white text-sm group-hover:text-[#FF8A70] transition-colors">{item.title}</p>
                      <p className="text-xs text-white/80 mt-0.5">{item.platformName} source</p>
                    </div>
                    <ArrowRight size={16} className="text-white/80 group-hover:text-[#FF8A70] group-hover:translate-x-1 transition-all shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Remaining 4 Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { data: serviceCategories.development, icon: Layout, color: "#A78BFA", links: [{ label: "Store Setup", to: "/services/setup" }, { label: "Custom Liquid", to: "/services/custom" }, { label: "Shopify Plus", to: "/services/plus" }] },
              { data: serviceCategories.maintenance, icon: Wrench, color: "#38BDF8", links: [{ label: "Bug Fixing", to: "/services/bug" }, { label: "Theme Fixes", to: "/services/theme-troubleshooting" }, { label: "App Conflicts", to: "/services/app-conflicts" }] },
              { data: serviceCategories.optimization, icon: TrendingUp, color: "#34D399", links: [{ label: "Shopify SEO", to: "/services/seo" }, { label: "Speed Work", to: "/services/speed" }, { label: "CRO UX", to: "/services/cro" }] },
              { data: serviceCategories.marketing, icon: MessageSquare, color: "#F0ABFC", links: [{ label: "Email & SMS", to: "/services/email-marketing" }, { label: "Paid Ads", to: "/services/paid-ads" }, { label: "Creator Systems", to: "/services/influencer-affiliate" }] },
            ].map((cat) => (
              <div key={cat.data.id} className="p-7 rounded-3xl bg-[#111827]/75 border border-white/15 flex flex-col justify-between space-y-6 hover:border-white/35 transition-all shadow-lg">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${cat.color}22`, color: cat.color }}>
                    <cat.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">{cat.data.name}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{cat.data.subtitle}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.links.map((l) => (
                      <Link key={l.to} to={l.to} className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/95 hover:text-white hover:bg-[#6D28D9] hover:border-[#A78BFA] transition-colors">
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link to={cat.data.path} className="inline-flex items-center gap-2 text-sm font-bold text-[#C4B5FD] hover:text-white transition-colors pt-3 border-t border-white/15">
                  Category Overview <ArrowRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* Compact Selected Work Introduction */}
    <ScrollReveal>
      <section className="py-20 bg-light dark:bg-navy relative overflow-hidden border-t border-navy/5 dark:border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="bg-white dark:bg-white/5 rounded-3xl border border-navy/10 dark:border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm">
            <div className="space-y-3 max-w-2xl">
              <p className="text-[#6D28D9] dark:text-[#A78BFA] text-[10px] font-bold uppercase tracking-[0.3em]">Portfolio</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white tracking-tight">
                Selected Work
              </h2>
              <p className="text-[#475569] dark:text-white/75 text-base leading-relaxed">
                Explore custom Shopify storefronts, redesigns, and e-commerce builds engineered for clarity, speed, and conversion.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="shrink-0 inline-flex items-center gap-3 bg-navy dark:bg-[#6D28D9] text-white hover:text-white px-7 py-4 rounded-full font-bold text-sm hover:bg-[#5B21B6] dark:hover:bg-[#5B21B6] border border-navy/15 dark:border-white/10 shadow-md transition-all"
            >
              View Our Portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* Call to Action Section */}
    <ScrollReveal>
      <section className="py-28 bg-navy relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <h2 className="section-h2 font-bold text-white tracking-tight">
              Ready to build, optimize, or <br />
              <span className="text-[#A78BFA] italic font-serif font-light">grow your Shopify store?</span>
            </h2>
            <p className="text-white/80 text-xl font-serif italic max-w-2xl mx-auto leading-relaxed">
              Share your store URL, technical goals, or upcoming migration plans to receive a clear development and growth roadmap.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 bg-[#C2410C] text-white hover:bg-[#9A3412] font-bold px-8 py-4 rounded-full transition-all duration-300 text-base min-h-[48px]">
                Let's Discuss Your Project <ArrowRight size={20} />
              </a>
              <Link to="/services" className="inline-flex items-center gap-3 bg-[#6D28D9] text-white hover:bg-[#5B21B6] font-bold px-8 py-4 rounded-full transition-all duration-300 text-base min-h-[48px]">
                Explore Services <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* Why Partner With Us */}
    <ScrollReveal>
      <section className="py-24 md:py-32 bg-navy text-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8 md:space-y-10">
              <h2 className="section-h2 font-bold tracking-tight">
                The Sheun Hub <br />
                <span className="text-[#A78BFA] italic font-serif font-light">Advantage</span>.
              </h2>
              <p className="text-white/80 text-xl max-w-lg leading-relaxed font-serif italic">
                Custom Liquid engineering, technical SEO, speed optimization, and structured platform migrations tailored for growing e-commerce businesses.
              </p>
              
              <div className="space-y-6 pt-4">
                {[
                  { title: "Custom Liquid Architecture", desc: "Lightweight Online Store 2.0 sections, Metaobjects, and clean code keep storefront maintenance straightforward and pages responsive." },
                  { title: "Speed & Technical SEO", desc: "Pruned third-party scripts, clean semantic heading structures, and JSON-LD schema support stronger organic discovery and smoother mobile buying." },
                  { title: "Direct Execution & Reliable Migrations", desc: "Work directly with the engineer scoping, building, optimizing, or migrating your store with clear milestones and pre-launch QA checklists." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[#A78BFA] mt-1">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-white/75 leading-relaxed max-w-md">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <ServiceVisualMockup visualType="dev-liquid" caption="Online Store 2.0 custom Liquid architecture and storefront optimization" />
              <div className="mt-6 bg-[#6D28D9] text-white p-6 rounded-2xl shadow-xl border border-white/15 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase font-bold tracking-widest opacity-80">Engineering Discipline</p>
                  <p className="text-2xl font-bold tracking-tight mt-1">Online Store 2.0 &amp; Technical SEO</p>
                </div>
                <Layers size={28} className="opacity-80 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* Contact Section - Visible Grid Style */}
    <ScrollReveal>
      <section className="py-32 bg-white dark:bg-navy relative overflow-hidden" id="contact">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-6">
                <p className="text-[#475569] dark:text-white/75 text-[10px] font-bold uppercase tracking-[0.12em] md:tracking-[0.3em]">Project Enquiry</p>
                <h2 className="section-h2 font-bold text-navy dark:text-white tracking-tight leading-none">
                  Let's Discuss <br />
                  <span className="italic font-serif font-light text-[#475569] dark:text-white/75">Your Project</span>.
                </h2>
                <p className="text-[#334155] dark:text-white/80 text-xl leading-relaxed max-w-md">
                  Ready to build, migrate, optimize, or scale your Shopify store? Submit your store details below and we will reply within 24 hours.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: "gmail", label: "Email", value: "sheunhost@gmail.com" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col sm:flex-row items-center sm:items-start gap-6 group text-center sm:text-left">
                    <div className="w-14 h-14 bg-light dark:bg-white/10 rounded-2xl flex items-center justify-center text-navy dark:text-white group-hover:bg-[#6D28D9] group-hover:text-white transition-all shrink-0 overflow-hidden">
                      <GmailIcon className="w-6 h-6 text-[#EA4335]" />
                    </div>
                    <div className="min-w-0 flex-grow">
                      <p className="text-[10px] font-bold text-[#475569] dark:text-white/75 uppercase tracking-widest">{item.label}</p>
                      <p className="text-lg font-bold text-navy dark:text-white break-all break-words">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-10 bg-navy text-white rounded-2xl space-y-6 relative overflow-hidden shadow-2xl border border-white/10">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Zap size={100} className="text-[#8B5CF6]" />
                </div>
                <div className="relative z-10 space-y-4">
                  <h3 className="text-xl font-bold">Free Growth Plan</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Not sure what your store needs? We'll provide a comprehensive review of your speed, design, and SEO completely free.
                  </p>
                  <Link to="/contact#contact-form" className="inline-flex items-center gap-2 text-[#C4B5FD] hover:text-white font-bold text-sm border-b border-[#C4B5FD]/40 pb-1 hover:border-white transition-all">
                    Claim Your Growth Plan <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-light dark:bg-white/5 p-10 md:p-16 rounded-3xl border border-navy/5 dark:border-white/10 shadow-sm">
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <motion.form 
                      key="home-contact-form"
                      noValidate
                      exit={{ opacity: 0, scale: 0.95 }}
                      onSubmit={handleSubmit} 
                      className="space-y-8"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label htmlFor="contact-name" className="text-[10px] font-bold text-[#334155] dark:text-white/80 uppercase tracking-widest ml-4">Name *</label>
                          <input
                            id="contact-name"
                            required
                            type="text"
                            name="name"
                            aria-label="Name"
                            aria-invalid={Boolean(contactErrors.name)}
                            onChange={() => {
                              if (contactErrors.name) setContactErrors(prev => ({ ...prev, name: "" }));
                              if (contactFormError) setContactFormError("");
                            }}
                            placeholder="John Doe"
                            className={`w-full bg-white dark:bg-white/10 border-b-2 ${contactErrors.name ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-3xl py-5 px-8 focus:border-[#8B5CF6] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                          />
                          {contactErrors.name && <p className="text-red-600 dark:text-red-400 text-xs ml-4">{contactErrors.name}</p>}
                        </div>
                        <div className="space-y-3">
                          <label htmlFor="contact-email" className="text-[10px] font-bold text-[#334155] dark:text-white/80 uppercase tracking-widest ml-4">Email Address *</label>
                          <input
                            id="contact-email"
                            required
                            type="email"
                            name="email"
                            aria-label="Email Address"
                            aria-invalid={Boolean(contactErrors.email)}
                            onChange={() => {
                              if (contactErrors.email) setContactErrors(prev => ({ ...prev, email: "" }));
                              if (contactFormError) setContactFormError("");
                            }}
                            placeholder="john@example.com"
                            className={`w-full bg-white dark:bg-white/10 border-b-2 ${contactErrors.email ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-3xl py-5 px-8 focus:border-[#8B5CF6] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                          />
                          {contactErrors.email && <p className="text-red-600 dark:text-red-400 text-xs ml-4">{contactErrors.email}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <label htmlFor="contact-website-url" className="text-[10px] font-bold text-[#334155] dark:text-white/80 uppercase tracking-widest ml-4">Website URL</label>
                          <input
                            id="contact-website-url"
                            type="text"
                            name="website_url"
                            aria-label="Website URL"
                            placeholder="https://yourstore.com"
                            className="w-full bg-white dark:bg-white/10 border-b-2 border-navy/10 dark:border-white/15 rounded-3xl py-5 px-8 focus:border-[#8B5CF6] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60"
                          />
                        </div>
                        <div className="space-y-3">
                          <label htmlFor="contact-service-required" className="text-[10px] font-bold text-[#334155] dark:text-white/80 uppercase tracking-widest ml-4">Service Required *</label>
                          <div className="relative">
                            <select id="contact-service-required" name="service_required" aria-label="Service Required" className="w-full bg-white dark:bg-navy border-b-2 border-navy/10 dark:border-white/15 rounded-3xl py-5 px-8 focus:border-[#8B5CF6] outline-none transition-all appearance-none font-medium text-navy dark:text-white">
                              <option className="bg-white dark:bg-navy text-navy dark:text-white">Shopify Development &amp; Custom Build</option>
                              <option className="bg-white dark:bg-navy text-navy dark:text-white">E-Commerce Growth &amp; CRO</option>
                              <option className="bg-white dark:bg-navy text-navy dark:text-white">Shopify SEO &amp; Store Optimization</option>
                              <option className="bg-white dark:bg-navy text-navy dark:text-white">Shopify Migration (WooCommerce / Wix / WP / Squarespace / Etsy)</option>
                              <option className="bg-white dark:bg-navy text-navy dark:text-white">Shopify Plus &amp; App Integrations</option>
                              <option className="bg-white dark:bg-navy text-navy dark:text-white">Maintenance, Bug Fix &amp; Support</option>
                            </select>
                            <ChevronDown className="absolute right-8 top-1/2 -translate-y-1/2 text-[#475569] dark:text-white/75 pointer-events-none" size={20} />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label htmlFor="contact-message" className="text-[10px] font-bold text-[#334155] dark:text-white/80 uppercase tracking-widest ml-4">Brief Project Description *</label>
                        <textarea
                          id="contact-message"
                          required
                          name="message"
                          rows={5}
                          aria-label="Brief Project Description"
                          aria-invalid={Boolean(contactErrors.message)}
                          onChange={() => {
                            if (contactErrors.message) setContactErrors(prev => ({ ...prev, message: "" }));
                            if (contactFormError) setContactFormError("");
                          }}
                          placeholder="Tell us about your Shopify project, store goals, or technical needs..."
                          className={`w-full bg-white dark:bg-white/10 border-b-2 ${contactErrors.message ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-2xl py-6 px-8 focus:border-[#8B5CF6] outline-none transition-all resize-none font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                        />
                        {contactErrors.message && <p className="text-red-600 dark:text-red-400 text-xs ml-4">{contactErrors.message}</p>}
                      </div>

                      {contactFormError && (
                        <div role="alert" className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-600 dark:text-red-400 text-sm font-medium flex items-start gap-2.5">
                          <AlertCircle size={18} className="shrink-0 mt-0.5" />
                          <span>{contactFormError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-navy dark:bg-[#6D28D9] text-white py-6 rounded-full font-bold text-lg hover:bg-[#5B21B6] dark:hover:bg-[#5B21B6] transition-all flex items-center justify-center gap-4 group shadow-xl cursor-pointer disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            Let's Discuss Your Project <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    <div
                      key="home-contact-success"
                      className="text-center py-12 space-y-8"
                    >
                      <div className="w-24 h-24 bg-[#6D28D9] text-white rounded-2xl flex items-center justify-center mx-auto shadow-xl rotate-3">
                        <CheckCircle2 size={48} />
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-3xl lg:text-4xl font-bold text-navy dark:text-white uppercase tracking-tight">Congratulations! Message Received.</h3>
                        <p className="text-[#334155] dark:text-white/80 text-lg max-w-sm mx-auto leading-relaxed">
                          Your message has been submitted. A response will be sent to you through <span className="font-bold">sheunhost@gmail.com</span> shortly. We'll review your inquiry and get back to you personally within 24 hours.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsSuccess(false)}
                        className="text-navy dark:text-white font-bold border-b-2 border-[#6D28D9] dark:border-[#A78BFA] pb-1 hover:text-[#6D28D9] dark:hover:text-[#A78BFA] transition-colors cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* Newsletter Section */}
    <ScrollReveal>
      <section className="py-24 bg-light dark:bg-navy relative overflow-hidden border-y border-navy/5 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-white dark:bg-white/5 rounded-2xl p-10 md:p-16 shadow-xl border border-navy/5 dark:border-white/10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 text-center md:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#6D28D9]/10 text-[#8B5CF6] rounded-2xl mb-2 overflow-hidden">
                <GmailIcon className="w-8 h-8 text-[#EA4335]" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-navy dark:text-white tracking-tight">
                Join the <span className="italic font-serif font-light text-[#475569] dark:text-white/75">Newsletter</span>
              </h2>
              <p className="text-[#475569] dark:text-white/75 text-lg">
                Get weekly tips on Shopify growth, conversion rate optimization, and eCommerce strategies.
              </p>
            </div>
            <div className="flex-1 w-full">
              <AnimatePresence mode="wait">
                {!isSubscribeSuccess ? (
                  <div className="space-y-2">
                    <motion.form 
                      key="newsletter-form"
                      noValidate
                      exit={{ opacity: 0, scale: 0.95 }}
                      onSubmit={handleSubscribe} 
                      className="relative flex flex-col sm:flex-row items-center gap-4 sm:gap-0"
                    >
                      <label htmlFor="newsletter-email" className="sr-only">Email address for weekly tips</label>
                      <input 
                        id="newsletter-email"
                        type="email" 
                        name="email" 
                        aria-label="Email address for weekly tips"
                        aria-invalid={Boolean(emailErrorSubscribe)}
                        onChange={() => {
                          if (emailErrorSubscribe) setEmailErrorSubscribe("");
                        }}
                        required
                        placeholder="Enter your email address" 
                        className={`w-full bg-light dark:bg-white/10 border-2 ${emailErrorSubscribe ? 'border-red-500' : 'border-navy/10 dark:border-white/15'} rounded-full py-6 pl-8 pr-8 sm:pr-40 focus:border-[#8B5CF6] outline-none transition-all font-medium text-navy dark:text-white placeholder:text-[#52525B] dark:placeholder:text-white/60`}
                      />
                      <button 
                        type="submit"
                        disabled={isSubscribing}
                        className="w-full sm:w-auto sm:absolute sm:right-3 bg-navy dark:bg-[#6D28D9] text-white px-8 py-4 sm:py-4 rounded-full font-bold hover:bg-[#5B21B6] dark:hover:bg-[#5B21B6] hover:text-white transition-colors disabled:opacity-50 min-h-[60px] cursor-pointer"
                      >
                        {isSubscribing ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                        ) : (
                          "Subscribe"
                        )}
                      </button>
                    </motion.form>
                    {emailErrorSubscribe && <p role="alert" className="text-red-600 dark:text-red-400 text-xs pl-4">{emailErrorSubscribe}</p>}
                  </div>
                ) : (
                  <div 
                    key="newsletter-success"
                    className="bg-[#6D28D9]/10 border border-[#8B5CF6]/20 rounded-2xl p-8 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-[#6D28D9] text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-navy dark:text-white font-bold text-xl uppercase tracking-tighter">Congratulations! You're in!</p>
                      <p className="text-[#334155] dark:text-white/80 font-serif italic">Your subscription is successful. A confirmation message from <span className="font-bold">sheunhost@gmail.com</span> will hit your inbox shortly.</p>
                    </div>
                  </div>
                )}
              </AnimatePresence>
              <p className="text-[10px] font-bold text-[#475569] dark:text-white/75 uppercase tracking-widest mt-4 text-center md:text-left">
                100% Privacy. We respect your data.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

    {/* CTA Banner - Recipe 2 */}
    <ScrollReveal>
      <section className="py-24 md:py-36 bg-navy-gradient relative overflow-hidden">
        {/* Top Wall 3-Color Gradient Separator */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />
        
        <div className="absolute inset-0 bg-[#6D28D9]/5 opacity-50" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div
            className="max-w-5xl mx-auto space-y-12"
          >
            <h2 className="hero-h1 font-bold text-white tracking-tight uppercase">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8A70] via-[#F0ABFC] to-[#A78BFA] italic font-serif font-light lowercase">Grow?</span>
            </h2>
            <p className="text-white/80 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-serif italic">
              Let's build a store that doesn't just look good, but converts visitors into loyal customers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/contact#contact-form" className="w-full sm:w-auto bg-gradient-to-r from-[#C2410C] via-[#A21CAF] to-[#6D28D9] text-white hover:brightness-110 px-8 md:px-12 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-500 shadow-2xl shadow-[#A21CAF]/40 flex items-center justify-center text-center min-h-[48px]">
                Get Your Free Growth Plan
              </Link>
              <Link to="/portfolio" className="w-full sm:w-auto text-white hover:text-[#F0ABFC] font-bold text-lg flex items-center justify-center gap-4 group text-center min-h-[48px] transition-colors">
                View Portfolio <div className="w-12 h-px bg-white/35 group-hover:w-20 group-hover:bg-[#FF8A70] transition-all duration-500" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  </PageWrapper>
  );
}
