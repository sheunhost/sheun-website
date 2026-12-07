import { useState, useEffect, useRef, FormEvent, lazy, Suspense, type CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Globe,
  CheckCircle2,
  Layout,
  RefreshCw,
  ExternalLink,
  Zap,
  Code2,
  MessageSquare,
  Send,
  ChevronDown,
  TrendingUp,
  AlertCircle,
  ShieldCheck,
  Lock,
  Wrench,
  Calendar,
  Compass,
  Settings,
  Rocket,
  HelpCircle,
  Award,
  Star,
  Quote
} from "lucide-react";
import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper";
import { openCalendlyPopup } from "../lib/utils";
import { GmailIcon, LinkedInIcon, UpworkIcon } from "../components/icons/SocialIcons";
import { WordRotator } from "../components/WordRotator";
import { serviceCategories, platformMigrations } from "../data/serviceArchitecture";
import { submitWeb3Form, isValidEmail, isLikelyValidUrl, trackFormConversion } from "../lib/formSubmit";
import HeroGlow from "../components/motion/HeroGlow";
import Marquee from "../components/motion/Marquee";
import Reveal from "../components/motion/Reveal";
import Tilt3D from "../components/motion/Tilt3D";
import ArchStack, { type Pillar } from "../components/motion/ArchStack";

const Gallery3D = lazy(() => import("../components/motion/Gallery3D"));

const heroProjects = [
  { name: "Lumiere Skin", type: "Beauty and luxury skincare", src: "/portfolio/lumiere-card.webp" },
  { name: "Momento", type: "Fashion and streetwear", src: "/portfolio/momento-card.webp" },
  { name: "Pupp’s", type: "Pets and care", src: "/portfolio/pupps-card.webp" },
  { name: "Ofino", type: "Beauty and skincare", src: "/portfolio/ofino-card.webp" },
  { name: "Streetwear store", type: "Unisex streetwear", src: "/portfolio/store1-card.webp" }
];

const homeArchPillars: Pillar[] = [
  {
    key: "migration",
    title: "Structured Migrations",
    description:
      "We extract supported products, variants, SKUs, collections, customer lists, and content, map historical URLs into clean Shopify 301 redirects, and validate every page in staging before DNS cutover.",
    points: [
      "1-to-1 legacy URL mapping and 301 redirect rule sets",
      "Clean variant matrix and collection hierarchy import",
      "Search Console sitemap verification post-launch"
    ]
  },
  {
    key: "liquid",
    title: "Online Store 2.0 Liquid",
    description:
      "We build responsive storefronts and custom Shopify sections directly within Online Store 2.0 standards so your team retains full theme editor control with maintainable, fast-loading templates.",
    points: [
      "Upgrade-safe Liquid sections and custom product templates",
      "Desktop and mobile responsive layout alignment",
      "Payment, tax, shipping, and Shopify Plus checkout config"
    ]
  },
  {
    key: "seo-speed",
    title: "Technical SEO and Speed",
    description:
      "From pruning orphan scripts left by uninstalled apps to structuring JSON-LD schemas and refining high-intent product page usability, every improvement focuses on measurable storefront quality.",
    points: [
      "Orphan script cleanup and asset loading refinement",
      "Canonical hygiene, heading hierarchy, and JSON-LD schema",
      "Clear add-to-cart, variant selector, and cart drawer usability"
    ]
  }
];

interface FaqItem {
  question: string;
  answer: string;
}

const homepageFaqs: FaqItem[] = [
  {
    question: "What does a Shopify migration include?",
    answer: "A structured migration transfers products, variants, collections, customer records, supported order history, pages, blog posts, and SEO metadata into Shopify, paired with 301 redirect mapping and pre-launch checks."
  },
  {
    question: "Which platforms can you migrate to Shopify?",
    answer: "We migrate stores from WooCommerce, Wix, WordPress, Squarespace, and Etsy to Shopify, and also rebuild outdated Shopify themes onto modern Online Store 2.0 templates."
  },
  {
    question: "What data transfers during migration, and are there limitations?",
    answer: "Products, SKUs, descriptions, images, collections, customer details, and supported historical orders migrate cleanly. Because legacy platforms encrypt passwords differently, customer accounts require a simple password reset or activation email after launch."
  },
  {
    question: "How is SEO handled during a migration or redesign?",
    answer: "Legacy URLs are inventoried and mapped with 301 redirects to matching Shopify URLs, page titles and meta descriptions are preserved or cleaned up, JSON-LD schema is checked, and updated sitemaps are prepared for Google Search Console. While search rankings depend on many external factors, technical URL continuity is treated as a priority."
  },
  {
    question: "How long does a typical project take?",
    answer: "Focused bug fixes, speed cleanups, or SEO sprints usually take 2 to 5 business days. Full platform migrations typically take 1 to 3 weeks depending on catalog size, while custom Online Store 2.0 builds run 2 to 5 weeks based on scope."
  },
  {
    question: "How does pricing work?",
    answer: "Projects are quoted with clear fixed-scope pricing after reviewing your storefront URL, requirements, and timeline. There are no mandatory long-term agency retainers for single builds or migrations."
  },
  {
    question: "Can you build custom functionality beyond standard themes?",
    answer: "Yes. Custom Online Store 2.0 Liquid sections, Metafields, Metaobjects, dynamic collection filters, bundle logic, and supported Shopify app or Checkout Extensibility workflows can all be tailored to your store."
  },
  {
    question: "What post-project support is included?",
    answer: "Every build and migration includes post-launch verification across forms, links, mobile layouts, and checkout paths. Ongoing maintenance, troubleshooting, and incremental CRO improvements are also available as needed."
  }
];

interface ClientTestimonial {
  name: string;
  role: string;
  rating: number;
  content: string;
}

const clientTestimonials: ClientTestimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "E-Commerce Founder",
    rating: 5,
    content: "Sheun Hub completely transformed our online presence. Our conversion rate doubled within the first month after the redesign."
  },
  {
    name: "Michael Chen",
    role: "Shopify Plus Merchant",
    rating: 5,
    content: "The level of expertise in Shopify development is unmatched. They handled our complex migration flawlessly without any downtime."
  },
  {
    name: "Emma Watson",
    role: "D2C Brand Director",
    rating: 5,
    content: "Incredible attention to detail and UX. Our new custom theme perfectly captures our brand identity while being lightning fast."
  },
  {
    name: "David Rodriguez",
    role: "Online Store Owner",
    rating: 5,
    content: "The best investment we have made for our e-commerce business. The technical SEO improvements alone brought in strong organic traffic."
  }
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [heroInView, setHeroInView] = useState(false);
  const [isDesktopHero, setIsDesktopHero] = useState(false);

  const [activeEnquiryTab, setActiveEnquiryTab] = useState<"enquiry" | "growth-plan">("enquiry");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [contactFormError, setContactFormError] = useState("");

  const [isRequestingPlan, setIsRequestingPlan] = useState(false);
  const [planRequested, setPlanRequested] = useState(false);
  const [planErrors, setPlanErrors] = useState<Record<string, string>>({});
  const [planFormError, setPlanFormError] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const updateMatch = () => setIsDesktopHero(mq.matches);
    updateMatch();
    if (mq.addEventListener) {
      mq.addEventListener("change", updateMatch);
    } else {
      mq.addListener(updateMatch);
    }

    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHeroInView(true);
      return () => {
        if (mq.removeEventListener) mq.removeEventListener("change", updateMatch);
        else mq.removeListener(updateMatch);
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHeroInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (mq.removeEventListener) mq.removeEventListener("change", updateMatch);
      else mq.removeListener(updateMatch);
    };
  }, []);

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
      {/* 1. Hero Section & Primary Positioning */}
      <section
        ref={heroRef}
        className="relative min-h-[680px] flex items-center pt-24 md:pt-28 pb-16 lg:pb-24 bg-[#101015] overflow-hidden"
      >
        <HeroGlow />
        {heroInView && isDesktopHero && (
          <Suspense fallback={null}>
            <Gallery3D projects={heroProjects} />
          </Suspense>
        )}

        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:block z-20 pointer-events-none">
          <div className="flex flex-col items-center gap-8">
            <div className="w-px h-24 bg-[#7C3AED]/40" />
            <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.35em] text-[#F9FAFB]/75">
              Sheun Hub · Shopify Partner
            </span>
          </div>
        </div>

        <div className="relative z-[2] container mx-auto px-6 max-w-7xl pointer-events-none">
          <div className="relative z-[2] max-w-[620px] space-y-7 md:space-y-8">
            <div className="space-y-5 md:space-y-6">
              <h1
                className="hero-in pointer-events-auto hero-h1 font-bold text-[#F9FAFB] tracking-tight text-balance"
                style={{ "--i": 1 } as CSSProperties}
              >
                Shopify Development &amp;{" "}
                <WordRotator
                  words={["Growth", "SEO", "Migration", "Marketing"]}
                  interval={5000}
                  wordClassName="text-transparent bg-clip-text bg-gradient-to-r from-[#C4B5FD] via-[#F472B6] to-[#FB923C]"
                />
              </h1>

              <p
                className="hero-in pointer-events-auto text-[#F9FAFB]/85 text-lg md:text-2xl max-w-2xl leading-relaxed font-light font-serif italic"
                style={{ "--i": 2 } as CSSProperties}
              >
                Sheun Hub helps businesses build, migrate, optimize, and grow their Shopify stores through custom development, technical Shopify SEO, storefront optimization, and reliable support.
              </p>

              <div
                className="hero-in pointer-events-auto grid grid-cols-1 md:grid-cols-3 gap-4 pt-1"
                style={{ "--i": 3 } as CSSProperties}
              >
                {[
                  {
                    title: "Store Development",
                    desc: "Online Store 2.0 themes, custom Liquid sections, Shopify Plus, and app integrations.",
                    path: "/shopify-development",
                    accent: "#C4B5FD",
                    border: "hover:border-[#7C3AED]"
                  },
                  {
                    title: "SEO & Optimization",
                    desc: "Technical Shopify SEO, storefront speed cleanup, and conversion UX improvements.",
                    path: "/shopify-optimization",
                    accent: "#F472B6",
                    border: "hover:border-[#EC4899]"
                  },
                  {
                    title: "Shopify Migration",
                    desc: "Structured moves from WooCommerce, Wix, WordPress, Squarespace, and Etsy.",
                    path: "/shopify-migration",
                    accent: "#FB923C",
                    border: "hover:border-[#F97316]"
                  }
                ].map((item) => (
                  <Link key={item.title} to={item.path} className="block h-full group">
                    <Tilt3D className="h-full rounded-2xl">
                      <div className={`bg-[#16161E]/95 hover:bg-[#1C1C26] border border-white/15 ${item.border} p-5 rounded-2xl h-full shadow-xl transition-all`}>
                        <div style={{ color: item.accent }} className="text-xs font-bold uppercase tracking-widest mb-1.5">
                          {item.title}
                        </div>
                        <p className="text-[#F9FAFB]/85 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </Tilt3D>
                  </Link>
                ))}
              </div>
            </div>

            {/* Conversion Point 1: Hero Primary & Secondary CTAs */}
            <div
              className="hero-in pointer-events-auto flex flex-col sm:flex-row items-center gap-4"
              style={{ "--i": 3 } as CSSProperties}
            >
              <a
                href="#contact"
                className="btn-shine w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all shadow-xl shadow-[#7C3AED]/30 flex items-center justify-center gap-3 text-center min-h-[52px]"
              >
                Discuss Your Project <ArrowRight size={20} />
              </a>
              <Link
                to="/services"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-[#F9FAFB] font-bold transition-all flex items-center justify-center gap-2 min-h-[52px] px-7 py-4 border border-white/25 hover:border-[#C4B5FD] rounded-full text-center text-base"
              >
                Explore Our Services
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto text-[#F9FAFB]/90 hover:text-[#C4B5FD] px-3 py-3 rounded-full font-semibold text-sm transition-all flex items-center justify-center gap-2 text-center min-h-[48px]"
              >
                View Our Portfolio <ArrowRight size={15} />
              </Link>
            </div>

            <div
              className="hero-in pointer-events-auto space-y-5 pt-6 border-t border-white/10"
              style={{ "--i": 4 } as CSSProperties}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  { label: "Core Focus", value: "Shopify Dev" },
                  { label: "Growth Engine", value: "SEO & Speed" },
                  { label: "Platform Moves", value: "Migrations" },
                  { label: "Reply Window", value: "Within 24h" }
                ].map((pillar) => (
                  <div key={pillar.label} className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F9FAFB]/70">{pillar.label}</p>
                    <p className="text-base md:text-lg font-bold text-[#F9FAFB] tracking-tight">{pillar.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.linkedin.com/in/sheun-hub-26b876321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/10 hover:bg-[#7C3AED] rounded-full text-[#7DD3FC] hover:text-white transition-all flex items-center justify-center"
                  aria-label="Sheun Hub LinkedIn profile"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~017eb19011cd354946"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/10 hover:bg-[#7C3AED] rounded-full text-[#4ADE80] hover:text-white transition-all flex items-center justify-center"
                  aria-label="Sheun Hub Upwork profile"
                >
                  <UpworkIcon className="w-4 h-4" />
                </a>
                <a
                  href="mailto:sheunhost@gmail.com"
                  className="p-2.5 bg-white/10 hover:bg-[#7C3AED] rounded-full text-[#FCA5A5] hover:text-white transition-all flex items-center justify-center"
                  aria-label="Email Sheun Hub"
                >
                  <GmailIcon className="w-4 h-4" />
                </a>
                <span className="text-xs text-[#F9FAFB]/75 font-medium pl-1 hidden lg:inline">
                  Drag or use arrow keys to explore the 3D storefront ring
                </span>
              </div>
            </div>
          </div>

          <div className="lg:hidden mt-10 max-w-[620px] pointer-events-auto">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#243845] bg-[#14232E] shadow-2xl">
              <img
                src="/portfolio/lumiere-card.webp"
                alt="Lumiere Skin Shopify store project built by Sheun Hub"
                width={800}
                height={600}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Marquee Under Hero */}
      <div className="bg-[#F5F5F7] dark:bg-[#16161E] border-b border-slate-200 dark:border-white/10">
        <Marquee
          items={[
            "Shopify Partner",
            "Online Store 2.0",
            "Custom Liquid",
            "Shopify Plus",
            "Checkout Extensibility",
            "301 redirect mapping",
            "Core Web Vitals",
            "Structured data"
          ]}
        />
      </div>

      {/* 2. Trust Indicators & Relevant Credentials */}
      <section
        aria-label="Technical Credentials and Focus Areas"
        className="py-12 bg-[#F5F5F7] dark:bg-[#16161E] border-b border-slate-200 dark:border-white/10 relative"
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                label: "Shopify Partner",
                sub: "Registered store builder",
                icon: ShieldCheck,
                iconClass: "bg-[#7C3AED]/12 dark:bg-[#7C3AED]/25 text-[#6D28D9] dark:text-[#C4B5FD]"
              },
              {
                label: "Online Store 2.0",
                sub: "Custom Liquid & Metaobjects",
                icon: Code2,
                iconClass: "bg-[#7C3AED]/12 dark:bg-[#7C3AED]/25 text-[#6D28D9] dark:text-[#C4B5FD]"
              },
              {
                label: "Technical SEO & Speed",
                sub: "Schema, speed & clean UX",
                icon: Globe,
                iconClass: "bg-[#EC4899]/12 dark:bg-[#EC4899]/25 text-[#BE185D] dark:text-[#F472B6]"
              },
              {
                label: "5-Platform Migrations",
                sub: "Woo, Wix, WP, Squarespace, Etsy",
                icon: RefreshCw,
                iconClass: "bg-[#F97316]/12 dark:bg-[#F97316]/25 text-[#C2410C] dark:text-[#FB923C]"
              }
            ].map((badge, idx) => (
              <Reveal key={badge.label} delay={idx * 0.08}>
                <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-[#101015] border border-slate-200/90 dark:border-white/10 shadow-sm transition-all h-full">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${badge.iconClass}`}>
                    <badge.icon size={22} />
                  </div>
                  <div>
                    <div className="font-bold text-[#101015] dark:text-[#F9FAFB] text-sm leading-tight font-sans">
                      {badge.label}
                    </div>
                    <p className="text-xs text-[#52525B] dark:text-[#F9FAFB]/75 font-medium mt-0.5">{badge.sub}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Technical Capabilities & Shopify Architecture Stack */}
      <section className="py-24 bg-[#101015] text-[#F9FAFB] border-b border-white/10 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-[#FB923C] text-xs font-bold uppercase tracking-[0.25em]">
              Engineering Standards
            </p>
            <h2 className="section-h2 font-bold text-[#F9FAFB] tracking-tight">
              Built Around Three Technical Pillars.
            </h2>
            <p className="text-[#F9FAFB]/80 text-base sm:text-lg leading-relaxed">
              Instead of shortcuts or unverified claims, Sheun Hub focuses on disciplined data mapping, clean Liquid development, and storefront technical health.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ArchStack pillars={homeArchPillars} darkSurface />
          </Reveal>
        </div>
      </section>

      {/* 4. Why Choose Sheun Hub? */}
      <section className="py-24 md:py-28 bg-white dark:bg-[#101015] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <Reveal className="max-w-3xl mb-14 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#6D28D9] dark:text-[#C4B5FD]">
              Partner Philosophy
            </p>
            <h2 className="section-h2 font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
              Why Choose Sheun Hub?
            </h2>
            <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base sm:text-lg leading-relaxed">
              Every storefront build, migration, and technical fix is handled directly with clear engineering standards focused on long-term maintainability and search visibility.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                number: "01",
                title: "Shopify-Focused Technical Implementation",
                desc: "Purpose-built Online Store 2.0 themes, custom Liquid sections, Metaobjects, and third-party app integrations engineered directly by a dedicated Shopify developer.",
                accent: "text-[#6D28D9] dark:text-[#C4B5FD]",
                badgeBg: "bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 border-[#7C3AED]/25"
              },
              {
                number: "02",
                title: "SEO-Conscious Development and Migration",
                desc: "Clean semantic HTML, structured JSON-LD schema, lightweight script loading, and mapped 301 redirects are built into every launch and migration from day one.",
                accent: "text-[#BE185D] dark:text-[#F472B6]",
                badgeBg: "bg-[#EC4899]/10 dark:bg-[#EC4899]/20 border-[#EC4899]/25"
              },
              {
                number: "03",
                title: "Solutions Tailored to Each Store's Requirements",
                desc: "Instead of forcing generic templates or unnecessary apps, technical architecture is scoped around your catalog complexity, buyer workflow, and business objectives.",
                accent: "text-[#C2410C] dark:text-[#FB923C]",
                badgeBg: "bg-[#F97316]/10 dark:bg-[#F97316]/20 border-[#F97316]/25"
              }
            ].map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08}>
                <div className="p-8 rounded-3xl bg-[#F5F5F7] dark:bg-[#16161E] border border-slate-200 dark:border-white/10 flex flex-col justify-between space-y-6 hover:border-[#7C3AED]/50 transition-colors h-full">
                  <div className="space-y-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold font-mono border ${pillar.badgeBg} ${pillar.accent}`}>
                      {pillar.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-sm sm:text-base leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Shopify Services & Five Service Categories */}
      <section className="py-24 md:py-28 bg-[#101015] text-[#F9FAFB] relative" id="services">
        <div className="container mx-auto px-6 max-w-7xl space-y-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[#FB923C] text-xs font-bold uppercase tracking-[0.25em]">Shopify Solutions</p>
              <h2 className="section-h2 font-bold text-[#F9FAFB] tracking-tight">
                Development, Migration &amp;{" "}
                <span className="italic font-serif font-light text-[#C4B5FD]">Store Solutions.</span>
              </h2>
              <p className="text-[#F9FAFB]/80 text-base sm:text-lg leading-relaxed">
                Five focused service categories spanning custom development, platform migrations, technical maintenance, SEO and conversion optimization, and retention marketing.
              </p>
            </div>

            {/* Conversion Point 2: Services Section CTA */}
            <Link
              to="/services"
              className="btn-shine inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-sm sm:text-base transition-all shadow-lg shadow-[#7C3AED]/25 shrink-0"
            >
              Explore Our Services <ArrowRight size={18} />
            </Link>
          </Reveal>

            {/* Category 1: Shopify Migration Featured Card */}
            <div className="p-8 md:p-11 rounded-3xl bg-[#16161E] border border-white/15 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F97316]" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#F97316]/15 text-[#FB923C] border border-[#F97316]/35">
                    <RefreshCw size={12} /> Category 01 · Shopify Migration
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#F9FAFB] tracking-tight">
                    Structured Shopify Store Migrations
                  </h3>
                  <p className="text-[#F9FAFB]/80 text-sm sm:text-base leading-relaxed">
                    Move your catalog, collections, customers, supported order data, content pages, and SEO metadata to Shopify with mapped 301 redirects and structured pre-launch validation.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/shopify-migration"
                      className="btn-shine bg-[#F97316] hover:bg-[#EA580C] text-[#101015] px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-colors shadow-md"
                    >
                      Explore Migration Hub <ArrowRight size={16} />
                    </Link>
                    <Link
                      to="/apply?service=woocommerce-to-shopify"
                      className="bg-white/10 border border-white/25 text-[#F9FAFB] hover:bg-white/15 hover:border-white/50 px-6 py-3.5 rounded-full font-bold text-sm inline-flex items-center gap-2 transition-colors"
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
                      className="p-4 rounded-2xl bg-[#101015] border border-white/15 hover:border-[#F97316] hover:bg-[#1C1C26] transition-all group flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-bold text-[#F9FAFB] text-sm group-hover:text-[#FB923C] transition-colors">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#F9FAFB]/70 mt-0.5">{item.platformName} source</p>
                      </div>
                      <ArrowRight size={16} className="text-[#F9FAFB]/75 group-hover:text-[#FB923C] group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Remaining 4 Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  data: serviceCategories.development,
                  icon: Layout,
                  accent: "#C4B5FD",
                  badgeBg: "rgba(124, 58, 237, 0.22)",
                  links: [
                    { label: "Store Setup", to: "/services/setup" },
                    { label: "Custom Liquid", to: "/services/custom" },
                    { label: "Shopify Plus", to: "/services/plus" }
                  ]
                },
                {
                  data: serviceCategories.maintenance,
                  icon: Wrench,
                  accent: "#F472B6",
                  badgeBg: "rgba(236, 72, 153, 0.2)",
                  links: [
                    { label: "Bug Fixing", to: "/services/bug" },
                    { label: "Theme Fixes", to: "/services/theme-troubleshooting" },
                    { label: "App Conflicts", to: "/services/app-conflicts" }
                  ]
                },
                {
                  data: serviceCategories.optimization,
                  icon: TrendingUp,
                  accent: "#C4B5FD",
                  badgeBg: "rgba(124, 58, 237, 0.22)",
                  links: [
                    { label: "Shopify SEO", to: "/services/seo" },
                    { label: "Speed Work", to: "/services/speed" },
                    { label: "CRO UX", to: "/services/cro" }
                  ]
                },
                {
                  data: serviceCategories.marketing,
                  icon: MessageSquare,
                  accent: "#FB923C",
                  badgeBg: "rgba(249, 115, 22, 0.2)",
                  links: [
                    { label: "Email & SMS", to: "/services/email-marketing" },
                    { label: "Paid Ads", to: "/services/paid-ads" },
                    { label: "Creator Systems", to: "/services/influencer-affiliate" }
                  ]
                }
              ].map((cat, idx) => (
                <Reveal key={cat.data.id} delay={idx * 0.08}>
                  <div className="p-7 rounded-3xl bg-[#16161E] border border-white/15 flex flex-col justify-between space-y-6 hover:border-[#7C3AED]/60 transition-all shadow-lg h-full">
                    <div className="space-y-4">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: cat.badgeBg, color: cat.accent }}
                      >
                        <cat.icon size={23} />
                      </div>
                      <h3 className="text-xl font-bold text-[#F9FAFB] tracking-tight">{cat.data.name}</h3>
                      <p className="text-sm text-[#F9FAFB]/80 leading-relaxed">{cat.data.subtitle}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {cat.links.map((l) => (
                          <Link
                            key={l.to}
                            to={l.to}
                            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#F9FAFB] hover:bg-[#7C3AED] hover:border-[#7C3AED] transition-colors"
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <Link
                      to={cat.data.path}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#C4B5FD] hover:text-white transition-colors pt-3 border-t border-white/10"
                    >
                      Category Overview <ArrowRight size={15} />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

      {/* 6. Compact Selected Work Section */}
      <section className="py-16 md:py-20 bg-[#F5F5F7] dark:bg-[#16161E] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <Reveal>
            <div className="bg-white dark:bg-[#101015] rounded-3xl border border-slate-200 dark:border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm">
              <div className="space-y-3 max-w-2xl">
                <p className="text-[#6D28D9] dark:text-[#C4B5FD] text-xs font-bold uppercase tracking-[0.25em]">
                  Portfolio
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
                  Selected Work
                </h2>
                <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base leading-relaxed">
                  Explore custom Shopify storefronts, theme rebuilds, and migration projects engineered for clarity, speed, and conversion.
                </p>
              </div>
              <Link
                to="/portfolio"
                className="btn-shine shrink-0 inline-flex items-center gap-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-7 py-4 rounded-full font-bold text-sm shadow-md transition-colors"
              >
                View Our Portfolio <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Three-Step Working Process */}
      <section className="py-24 bg-white dark:bg-[#101015] border-b border-slate-200 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <Reveal className="max-w-3xl mb-14 space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#BE185D] dark:text-[#F472B6]">
              Workflow
            </p>
            <h2 className="section-h2 font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
              How Every Project Moves to Launch
            </h2>
            <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base sm:text-lg leading-relaxed">
              A structured three-step approach keeps technical changes predictable, testable, and aligned with your store goals.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                step: "Step 1",
                title: "Discovery",
                desc: "We review your business model, existing store setup, catalog data, and technical or migration requirements to define a clear scope and timeline.",
                icon: Compass,
                iconStyle: "bg-[#7C3AED]/12 dark:bg-[#7C3AED]/25 text-[#6D28D9] dark:text-[#C4B5FD]"
              },
              {
                step: "Step 2",
                title: "Implementation",
                desc: "Agreed theme development, custom Liquid work, catalog migration, SEO cleanup, or speed optimization is built in a staging environment without disrupting live orders.",
                icon: Settings,
                iconStyle: "bg-[#EC4899]/12 dark:bg-[#EC4899]/25 text-[#BE185D] dark:text-[#F472B6]"
              },
              {
                step: "Step 3",
                title: "Testing and Launch",
                desc: "Every layout, mobile flow, form, 301 redirect, and checkout path is verified before go-live, followed by coordinated launch checks and handoff support.",
                icon: Rocket,
                iconStyle: "bg-[#F97316]/12 dark:bg-[#F97316]/25 text-[#C2410C] dark:text-[#FB923C]"
              }
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="p-8 rounded-3xl bg-[#F5F5F7] dark:bg-[#16161E] border border-slate-200 dark:border-white/10 space-y-5 h-full">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] dark:text-[#C4B5FD] font-mono">
                      {item.step}
                    </span>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.iconStyle}`}>
                      <item.icon size={20} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials & Verified Profiles */}
      <section className="py-22 bg-[#F5F5F7] dark:bg-[#16161E] border-b border-slate-200 dark:border-white/10" id="testimonials">
        <div className="container mx-auto px-6 max-w-7xl space-y-12">
          <Reveal className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#6D28D9] dark:text-[#C4B5FD]">
              <Award size={15} />
              Client Testimonials
            </div>
            <h2 className="section-h2 font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
              Trusted by Growing E-Commerce Brands
            </h2>
            <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base sm:text-lg leading-relaxed">
              Read what merchants say about working with Sheun Hub, or inspect our verified Upwork contract history and LinkedIn profile directly.
            </p>
          </Reveal>

          {/* Restored Client Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clientTestimonials.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 0.08}>
                <article className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-[#101015] border border-slate-200 dark:border-white/10 shadow-sm flex flex-col justify-between space-y-6 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1 text-[#F97316]" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: item.rating }).map((_, idxStar) => (
                          <Star key={idxStar} size={16} fill="currentColor" />
                        ))}
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#6D28D9] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
                        <Quote size={18} />
                      </div>
                    </div>

                    <p className="text-[#101015] dark:text-[#F9FAFB]/90 text-base sm:text-lg font-serif italic leading-relaxed">
                      &ldquo;{item.content}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/10">
                    <p className="font-bold text-[#101015] dark:text-[#F9FAFB] text-base">{item.name}</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD] mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Verified External Profile Links */}
          <Reveal className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <a
              href="https://www.upwork.com/freelancers/~017eb19011cd354946"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-white dark:bg-[#101015] border border-slate-200 dark:border-white/10 hover:border-[#7C3AED] transition-all flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/12 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                  <UpworkIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#101015] dark:text-[#F9FAFB] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                    Upwork Client Feedback
                  </h3>
                  <p className="text-sm text-[#52525B] dark:text-[#F9FAFB]/75">
                    Public marketplace reviews
                  </p>
                </div>
              </div>
              <ExternalLink size={16} className="text-[#6D28D9] dark:text-[#C4B5FD] shrink-0" />
            </a>

            <a
              href="https://www.linkedin.com/in/sheun-hub-26b876321"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-white dark:bg-[#101015] border border-slate-200 dark:border-white/10 hover:border-[#7C3AED] transition-all flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-500/12 flex items-center justify-center text-sky-700 dark:text-sky-400 shrink-0">
                  <LinkedInIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#101015] dark:text-[#F9FAFB] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                    LinkedIn Profile
                  </h3>
                  <p className="text-sm text-[#52525B] dark:text-[#F9FAFB]/75">
                    Professional credentials
                  </p>
                </div>
              </div>
              <ExternalLink size={16} className="text-[#6D28D9] dark:text-[#C4B5FD] shrink-0" />
            </a>

            <Link
              to="/portfolio"
              className="p-6 rounded-2xl bg-white dark:bg-[#101015] border border-slate-200 dark:border-white/10 hover:border-[#7C3AED] transition-all flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#7C3AED]/12 dark:bg-[#7C3AED]/25 flex items-center justify-center text-[#6D28D9] dark:text-[#C4B5FD] shrink-0">
                  <Layout size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#101015] dark:text-[#F9FAFB] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                    Selected Store Builds
                  </h3>
                  <p className="text-sm text-[#52525B] dark:text-[#F9FAFB]/75">
                    Explore case studies
                  </p>
                </div>
              </div>
              <ArrowRight size={16} className="text-[#6D28D9] dark:text-[#C4B5FD] shrink-0" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 9. Compact FAQ Section Before Final Enquiry */}
      <section className="py-24 bg-white dark:bg-[#101015] border-b border-slate-200 dark:border-white/10" id="faq">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal className="text-center mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/10 border border-slate-200 dark:border-white/15 text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD]">
              <HelpCircle size={14} />
              Frequently Asked Questions
            </div>
            <h2 className="section-h2 font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
              Common Questions About Working Together
            </h2>
            <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base max-w-2xl mx-auto">
              Clear answers covering Shopify migrations, SEO preservation, project timelines, custom development, and support.
            </p>
          </Reveal>

          <div className="space-y-3">
            {homepageFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <Reveal key={faq.question} delay={idx * 0.08}>
                  <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#16161E] border border-slate-200 dark:border-white/10 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/70 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="font-bold text-sm sm:text-base text-[#101015] dark:text-[#F9FAFB]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-[#6D28D9] dark:text-[#C4B5FD] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#52525B] dark:text-[#F9FAFB]/80 leading-relaxed border-t border-slate-200/80 dark:border-white/10 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Final Project Enquiry Section (Conversion Point 3) */}
      <Reveal>
        <section className="py-24 md:py-28 bg-[#F5F5F7] dark:bg-[#16161E] relative overflow-hidden" id="contact">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Direct Contact & 30-Min Call Booking */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <p className="text-[#6D28D9] dark:text-[#C4B5FD] text-xs font-bold uppercase tracking-[0.25em]">
                    Project Enquiry
                  </p>
                  <h2 className="section-h2 font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight leading-tight">
                    Start Your{" "}
                    <span className="italic font-serif font-light text-[#52525B] dark:text-[#C4B5FD]">
                      Shopify Project
                    </span>
                  </h2>
                  <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base sm:text-lg leading-relaxed">
                    Share your store URL, migration platform, or technical requirements below and we will reply personally within 24 hours.
                  </p>
                </div>

                <div className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-[#101015] border border-slate-200 dark:border-white/10">
                  <div className="w-12 h-12 bg-[#F5F5F7] dark:bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <GmailIcon className="w-6 h-6 text-[#EA4335]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#52525B] dark:text-[#F9FAFB]/70 uppercase tracking-widest">
                      Direct Email
                    </p>
                    <a
                      href="mailto:sheunhost@gmail.com"
                      className="text-base sm:text-lg font-bold text-[#101015] dark:text-[#F9FAFB] hover:text-[#6D28D9] dark:hover:text-[#C4B5FD] transition-colors break-all"
                    >
                      sheunhost@gmail.com
                    </a>
                  </div>
                </div>

                {/* 30-Minute Direct Call Booking Card */}
                <div className="p-8 bg-[#101015] text-[#F9FAFB] rounded-3xl space-y-5 relative overflow-hidden shadow-xl border border-white/10">
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F97316]" />
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F472B6]">
                    <Calendar size={14} /> Free 30-Minute Call
                  </div>
                  <h3 className="text-xl font-bold text-[#F9FAFB]">Prefer to talk through your project live?</h3>
                  <p className="text-[#F9FAFB]/80 text-sm leading-relaxed">
                    Book a free 30-minute strategy call directly with no account login required to review your migration scope, Liquid build, or technical fixes.
                  </p>
                  <button
                    type="button"
                    onClick={openCalendlyPopup}
                    className="btn-shine w-full py-3.5 px-6 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Book Free 30-Min Call <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Right Column: Project Enquiry & Free Growth Plan Tabbed Form Card */}
              <div className="lg:col-span-7">
                <div className="bg-white dark:bg-[#101015] p-7 sm:p-10 md:p-12 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm space-y-8">
                  {/* Tab Selector */}
                  <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#F5F5F7] dark:bg-[#16161E] border border-slate-200 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveEnquiryTab("enquiry")}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        activeEnquiryTab === "enquiry"
                          ? "bg-[#7C3AED] text-white shadow-sm"
                          : "text-[#52525B] dark:text-[#F9FAFB]/80 hover:text-[#101015] dark:hover:text-white"
                      }`}
                    >
                      Project Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveEnquiryTab("growth-plan")}
                      className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        activeEnquiryTab === "growth-plan"
                          ? "bg-[#7C3AED] text-white shadow-sm"
                          : "text-[#52525B] dark:text-[#F9FAFB]/80 hover:text-[#101015] dark:hover:text-white"
                      }`}
                    >
                      Free Growth Plan Review
                    </button>
                  </div>

                  {activeEnquiryTab === "enquiry" ? (
                    <AnimatePresence mode="wait">
                      {!isSuccess ? (
                        <motion.form
                          key="home-contact-form"
                          noValidate
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handleSubmit}
                          className="space-y-6"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label htmlFor="contact-name" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                                Name *
                              </label>
                              <input
                                id="contact-name"
                                required
                                type="text"
                                name="name"
                                aria-invalid={Boolean(contactErrors.name)}
                                onChange={() => {
                                  if (contactErrors.name) setContactErrors((prev) => ({ ...prev, name: "" }));
                                  if (contactFormError) setContactFormError("");
                                }}
                                placeholder="Your full name"
                                className={`w-full bg-[#F5F5F7] dark:bg-[#16161E] border ${
                                  contactErrors.name ? "border-red-500" : "border-slate-200 dark:border-white/15"
                                } rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50`}
                              />
                              {contactErrors.name && (
                                <p className="text-red-600 dark:text-red-400 text-xs">{contactErrors.name}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="contact-email" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                                Email Address *
                              </label>
                              <input
                                id="contact-email"
                                required
                                type="email"
                                name="email"
                                aria-invalid={Boolean(contactErrors.email)}
                                onChange={() => {
                                  if (contactErrors.email) setContactErrors((prev) => ({ ...prev, email: "" }));
                                  if (contactFormError) setContactFormError("");
                                }}
                                placeholder="you@store.com"
                                className={`w-full bg-[#F5F5F7] dark:bg-[#16161E] border ${
                                  contactErrors.email ? "border-red-500" : "border-slate-200 dark:border-white/15"
                                } rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50`}
                              />
                              {contactErrors.email && (
                                <p className="text-red-600 dark:text-red-400 text-xs">{contactErrors.email}</p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label htmlFor="contact-website-url" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                                Website URL
                              </label>
                              <input
                                id="contact-website-url"
                                type="text"
                                name="website_url"
                                placeholder="https://yourstore.com"
                                className="w-full bg-[#F5F5F7] dark:bg-[#16161E] border border-slate-200 dark:border-white/15 rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50"
                              />
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="contact-service-required" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                                Service Required *
                              </label>
                              <div className="relative">
                                <select
                                  id="contact-service-required"
                                  name="service_required"
                                  className="w-full bg-[#F5F5F7] dark:bg-[#16161E] border border-slate-200 dark:border-white/15 rounded-2xl py-4 px-5 pr-11 focus:border-[#7C3AED] outline-none transition-all appearance-none font-medium text-[#101015] dark:text-[#F9FAFB]"
                                >
                                  <option className="bg-white dark:bg-[#101015] text-[#101015] dark:text-[#F9FAFB]">
                                    Shopify Development &amp; Custom Build
                                  </option>
                                  <option className="bg-white dark:bg-[#101015] text-[#101015] dark:text-[#F9FAFB]">
                                    Shopify Migration (WooCommerce / Wix / WP / Squarespace / Etsy)
                                  </option>
                                  <option className="bg-white dark:bg-[#101015] text-[#101015] dark:text-[#F9FAFB]">
                                    Shopify SEO &amp; Store Optimization
                                  </option>
                                  <option className="bg-white dark:bg-[#101015] text-[#101015] dark:text-[#F9FAFB]">
                                    E-Commerce Growth &amp; CRO
                                  </option>
                                  <option className="bg-white dark:bg-[#101015] text-[#101015] dark:text-[#F9FAFB]">
                                    Shopify Plus &amp; App Integrations
                                  </option>
                                  <option className="bg-white dark:bg-[#101015] text-[#101015] dark:text-[#F9FAFB]">
                                    Maintenance, Bug Fix &amp; Support
                                  </option>
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#52525B] dark:text-[#F9FAFB]/70 pointer-events-none" size={18} />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="contact-message" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                              Brief Project Description *
                            </label>
                            <textarea
                              id="contact-message"
                              required
                              name="message"
                              rows={4}
                              aria-invalid={Boolean(contactErrors.message)}
                              onChange={() => {
                                if (contactErrors.message) setContactErrors((prev) => ({ ...prev, message: "" }));
                                if (contactFormError) setContactFormError("");
                              }}
                              placeholder="Tell us about your Shopify store, current platform, or goals..."
                              className={`w-full bg-[#F5F5F7] dark:bg-[#16161E] border ${
                                contactErrors.message ? "border-red-500" : "border-slate-200 dark:border-white/15"
                              } rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all resize-none font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50`}
                            />
                            {contactErrors.message && (
                              <p className="text-red-600 dark:text-red-400 text-xs">{contactErrors.message}</p>
                            )}
                          </div>

                          {contactFormError && (
                            <div role="alert" className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-400 text-sm font-medium flex items-start gap-2.5">
                              <AlertCircle size={18} className="shrink-0 mt-0.5" />
                              <span>{contactFormError}</span>
                            </div>
                          )}

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="btn-shine w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-5 rounded-full font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#7C3AED]/25 cursor-pointer disabled:opacity-60"
                          >
                            {isSubmitting ? (
                              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                              <>
                                Discuss Your Project <Send size={18} />
                              </>
                            )}
                          </button>
                        </motion.form>
                      ) : (
                        <div key="home-contact-success" className="text-center py-10 space-y-6">
                          <div className="w-20 h-20 bg-[#7C3AED] text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                            <CheckCircle2 size={40} />
                          </div>
                          <div className="space-y-3">
                            <h3 className="text-2xl sm:text-3xl font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
                              Project Enquiry Received
                            </h3>
                            <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base max-w-md mx-auto leading-relaxed">
                              Thank you for reaching out. We will review your details and reply from <span className="font-bold text-[#101015] dark:text-white">sheunhost@gmail.com</span> within 24 hours.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setIsSuccess(false)}
                            className="text-[#6D28D9] dark:text-[#C4B5FD] font-bold border-b-2 border-[#7C3AED] pb-1 hover:opacity-80 transition-opacity cursor-pointer"
                          >
                            Send another enquiry
                          </button>
                        </div>
                      )}
                    </AnimatePresence>
                  ) : (
                    <AnimatePresence mode="wait">
                      {!planRequested ? (
                        <motion.form
                          key="home-growth-plan-form"
                          noValidate
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onSubmit={handlePlanRequest}
                          className="space-y-6"
                        >
                          <p className="text-sm text-[#52525B] dark:text-[#F9FAFB]/80 leading-relaxed">
                            Share your store URL for a free 3-step technical review covering theme speed, SEO structure, and conversion bottlenecks.
                          </p>

                          {planFormError && (
                            <div role="alert" className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-400 text-sm font-medium flex items-start gap-2.5">
                              <AlertCircle size={18} className="shrink-0 mt-0.5" />
                              <span>{planFormError}</span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label htmlFor="plan-name" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                                Your Name *
                              </label>
                              <input
                                id="plan-name"
                                type="text"
                                name="name"
                                required
                                aria-invalid={Boolean(planErrors.name)}
                                onChange={() => {
                                  if (planErrors.name) setPlanErrors((prev) => ({ ...prev, name: "" }));
                                  if (planFormError) setPlanFormError("");
                                }}
                                placeholder="Your name"
                                className={`w-full bg-[#F5F5F7] dark:bg-[#16161E] border ${
                                  planErrors.name ? "border-red-500" : "border-slate-200 dark:border-white/15"
                                } rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50`}
                              />
                              {planErrors.name && (
                                <p className="text-red-600 dark:text-red-400 text-xs">{planErrors.name}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="plan-email" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                                Email Address *
                              </label>
                              <input
                                id="plan-email"
                                type="email"
                                name="email"
                                required
                                aria-invalid={Boolean(planErrors.email)}
                                onChange={() => {
                                  if (planErrors.email) setPlanErrors((prev) => ({ ...prev, email: "" }));
                                  if (planFormError) setPlanFormError("");
                                }}
                                placeholder="you@store.com"
                                className={`w-full bg-[#F5F5F7] dark:bg-[#16161E] border ${
                                  planErrors.email ? "border-red-500" : "border-slate-200 dark:border-white/15"
                                } rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50`}
                              />
                              {planErrors.email && (
                                <p className="text-red-600 dark:text-red-400 text-xs">{planErrors.email}</p>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="plan-store-url" className="block text-xs font-bold text-[#101015] dark:text-[#F9FAFB] uppercase tracking-wider">
                              Store URL *
                            </label>
                            <input
                              id="plan-store-url"
                              type="text"
                              name="store_url"
                              required
                              aria-invalid={Boolean(planErrors.store_url)}
                              onChange={() => {
                                if (planErrors.store_url) setPlanErrors((prev) => ({ ...prev, store_url: "" }));
                                if (planFormError) setPlanFormError("");
                              }}
                              placeholder="https://yourstore.com"
                              className={`w-full bg-[#F5F5F7] dark:bg-[#16161E] border ${
                                planErrors.store_url ? "border-red-500" : "border-slate-200 dark:border-white/15"
                              } rounded-2xl py-4 px-5 focus:border-[#7C3AED] outline-none transition-all font-medium text-[#101015] dark:text-[#F9FAFB] placeholder:text-[#52525B] dark:placeholder:text-[#F9FAFB]/50`}
                            />
                            {planErrors.store_url && (
                              <p className="text-red-600 dark:text-red-400 text-xs">{planErrors.store_url}</p>
                            )}
                          </div>

                          <button
                            type="submit"
                            disabled={isRequestingPlan}
                            className="btn-shine w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-5 rounded-full font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-[#7C3AED]/25 cursor-pointer disabled:opacity-60"
                          >
                            {isRequestingPlan ? (
                              <>
                                <RefreshCw className="animate-spin" size={18} />
                                Creating your request...
                              </>
                            ) : (
                              <>
                                <Zap size={18} />
                                Get My Free Growth Plan
                              </>
                            )}
                          </button>

                          <p className="text-center text-xs text-[#52525B] dark:text-[#F9FAFB]/70 flex justify-center items-center gap-2">
                            <Lock size={12} /> Private store review. No spam.
                          </p>
                        </motion.form>
                      ) : (
                        <div key="home-growth-plan-success" className="text-center py-10 space-y-6">
                          <div className="w-20 h-20 bg-[#7C3AED]/15 rounded-2xl flex items-center justify-center mx-auto">
                            <CheckCircle2 size={40} className="text-[#6D28D9] dark:text-[#C4B5FD]" />
                          </div>
                          <div className="space-y-3">
                            <h3 className="text-2xl sm:text-3xl font-bold text-[#101015] dark:text-[#F9FAFB] tracking-tight">
                              Growth Plan Request Received
                            </h3>
                            <p className="text-[#52525B] dark:text-[#F9FAFB]/80 text-base max-w-md mx-auto leading-relaxed">
                              We will review your storefront and send your 3-step action notes from <span className="font-bold text-[#101015] dark:text-white">sheunhost@gmail.com</span> within 24 to 48 hours.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setPlanRequested(false)}
                            className="text-[#6D28D9] dark:text-[#C4B5FD] font-bold border-b-2 border-[#7C3AED] pb-1 hover:opacity-80 transition-opacity cursor-pointer"
                          >
                            Submit another store
                          </button>
                        </div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </PageWrapper>
  );
}
