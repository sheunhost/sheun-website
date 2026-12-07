import { useState, FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Gift,
  Loader2,
  Send,
  ShieldCheck,
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import Reveal from "../components/motion/Reveal";
import {
  isLikelyValidUrl,
  isValidEmail,
  submitWeb3Form,
  trackFormConversion,
} from "../lib/formSubmit";

interface CampaignService {
  index: string;
  title: string;
  description: string;
  value: string;
  image: string;
  imageAlt: string;
}

const campaignServices: CampaignService[] = [
  {
    index: "01",
    title: "Shopify Migration",
    description:
      "Structured store transfers from WooCommerce, Wix, WordPress, Squarespace, or Etsy onto clean Shopify architecture.",
    value:
      "Preserves product catalogs, customer records, and 301 SEO redirects so you enter 2027 without broken links or platform bottlenecks.",
    image: "/christmas/service-storefront.webp",
    imageAlt: "Editorial e-commerce packaging and Shopify storefront migration workspace",
  },
  {
    index: "02",
    title: "Shopify Development and Redesign",
    description:
      "Custom Online Store 2.0 Liquid sections, cohesive visual layouts, and responsive templates tailored to your catalog.",
    value:
      "Replaces rigid theme workarounds with clean, maintainable sections that elevate brand presentation across mobile and desktop.",
    image: "/portfolio/lumiere-card.webp",
    imageAlt: "Bespoke Shopify storefront redesign built by Sheun Hub",
  },
  {
    index: "03",
    title: "Shopify Store Optimization",
    description:
      "Comprehensive cleanup of storefront navigation, product page clarity, app clutter, and leftover theme code.",
    value:
      "Streamlines merchandising structure and removes hidden storefront friction before Q1 marketing campaigns scale.",
    image: "/christmas/service-optimization.webp",
    imageAlt: "Precision drafting tools and optimization analytics on dark walnut desk",
  },
  {
    index: "04",
    title: "Shopify SEO",
    description:
      "Technical metadata refinements, heading hierarchy, clean URL canonicals, alt text coverage, and Product JSON-LD markup.",
    value:
      "Helps search engines index collections and product pages accurately for stronger organic visibility throughout the year ahead.",
    image: "/portfolio/ofino-card.webp",
    imageAlt: "Clean Shopify product hierarchy and structured collection design",
  },
  {
    index: "05",
    title: "Store Speed Improvement",
    description:
      "Targeted script auditing, removal of orphaned app code, asset sizing cleanup, and Core Web Vitals tuning.",
    value:
      "Delivers a faster mobile browsing experience so paid and organic shoppers reach product pages without waiting.",
    image: "/portfolio/momento-card.webp",
    imageAlt: "Fast responsive Shopify storefront layout across product collections",
  },
  {
    index: "06",
    title: "Conversion Rate Optimization",
    description:
      "Practical UX improvements covering above-the-fold hierarchy, variant selection, trust clarity, and cart drawer flow.",
    value:
      "Makes buying easier on mobile and desktop so more visitors complete checkout without hesitation.",
    image: "/portfolio/store1-card.webp",
    imageAlt: "Conversion-focused Shopify storefront product page architecture",
  },
];

const upgradeHighlights = [
  "Full storefront UX, speed, and technical SEO inspection",
  "Priority action plan built specifically around your Shopify URL",
  "Direct implementation roadmap for migration, cleanup, or CRO fixes",
  "Clear fixed-scope recommendations ready for Q1 2027 execution",
];

const helpOptions = [
  "$147 - Your Christmas Store Upgrade",
  "$147 - Shopify Migration",
  "$147 - Shopify Development and Redesign",
  "$147 - Shopify Store Optimization",
  "$147 - Shopify SEO",
  "$147 - Store Speed Improvement",
  "$147 - Conversion Rate Optimization",
];

function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Christmas2027() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [helpTopic, setHelpTopic] = useState(helpOptions[0]);
  const [details, setDetails] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanUrl = storeUrl.trim();
    const cleanDetails = details.trim();

    const errors: Record<string, string> = {};
    if (cleanName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!isValidEmail(cleanEmail)) {
      errors.email = "Please enter a valid business email address.";
    }
    if (!isLikelyValidUrl(cleanUrl)) {
      errors.storeUrl = "Please enter your store website URL (e.g. yourbrand.com).";
    }

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setErrorMessage("Please complete the highlighted required fields before submitting.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    const formattedMessage = [
      "CHRISTMAS 2026 / NEW YEAR 2027 CAMPAIGN ENQUIRY - SHEUN HUB",
      "",
      "Source Page: https://www.sheun.online/christmas-2027",
      "Discount Price: $147 USD (Regularly $259)",
      `Full Name: ${cleanName}`,
      `Business Email: ${cleanEmail}`,
      `Store URL: ${cleanUrl}`,
      `Help Requested: ${helpTopic}`,
      "",
      "Additional Project Details:",
      cleanDetails || "None provided",
    ].join("\n");

    const result = await submitWeb3Form({
      subject: `Christmas Page ($147 USD) Enquiry: ${helpTopic} - ${cleanName}`,
      fromName: "Sheun Hub Christmas 2027 ($147 Offer)",
      name: cleanName,
      email: cleanEmail,
      message: formattedMessage,
      fields: {
        source_page: "/christmas-2027",
        campaign: "Christmas 2026 / New Year 2027",
        offer_price: "$147 USD (Main Price $259)",
        store_url: cleanUrl,
        help_topic: helpTopic,
        additional_details: cleanDetails || "Not provided",
      },
    });

    setIsSubmitting(false);

    if (result.success) {
      trackFormConversion();
      setIsSuccess(true);
    } else {
      setErrorMessage(result.message);
    }
  };

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Christmas Store Upgrade ($147) | Sheun Hub",
      description:
        "Make this Christmas an opportunity to improve your Shopify store for 2027. Claim the Christmas Store Upgrade promotional offer for $147 USD (originally $259).",
      url: "https://www.sheun.online/christmas-2027",
      isPartOf: {
        "@type": "WebSite",
        name: "Sheun Hub",
        url: "https://www.sheun.online",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Christmas Shopify Store Upgrade",
      provider: {
        "@type": "ProfessionalService",
        "@id": "https://www.sheun.online/#organization",
        name: "Sheun Hub",
        url: "https://www.sheun.online",
      },
      areaServed: "Worldwide",
      description:
        "Shopify migration, development, SEO, store optimization, speed improvement, and conversion rate optimization for $147 USD (originally $259) ahead of 2027.",
      offers: {
        "@type": "Offer",
        price: "147",
        priceCurrency: "USD",
        url: "https://www.sheun.online/christmas-2027#claim-offer",
      },
    },
  ];

  return (
    <PageWrapper
      title="Christmas Shopify Offer ($147 Store Upgrade) | Sheun Hub"
      description="Upgrade your Shopify store this Christmas for $147 USD (originally $259). Shopify migration, redesign, SEO, speed optimization, and CRO by Sheun Hub."
      keywords="Christmas Shopify offer, Shopify store upgrade 2027, Shopify migration, Shopify development, Shopify SEO, Shopify speed optimization, Sheun Hub"
      canonical="/christmas-2027"
      image="/christmas/hero-banner.webp"
      schema={schema}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Christmas 2027 Offer", path: "/christmas-2027" },
      ]}
      className="bg-[#1A100B] text-[#FBF7EF]"
    >
      {/* 1. HERO BANNER */}
      <section className="relative bg-[#1A100B] text-[#FBF7EF] border-b border-[#D4AF37]/25 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background:
              "radial-gradient(circle at 78% 22%, rgba(212,175,55,0.16), transparent 45%), radial-gradient(circle at 12% 85%, rgba(14,36,28,0.85), transparent 55%)",
          }}
        />

        <div className="container mx-auto px-6 max-w-7xl py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#E6C767]">
                <span>Sheun Hub</span>
                <span aria-hidden="true" className="text-[#D4AF37]/60">
                  ·
                </span>
                <span>Christmas 2026 &amp; New Year 2027</span>
              </div>

              <h1
                className="font-serif font-bold text-[#FBF7EF] tracking-tight text-balance"
                style={{ fontSize: "clamp(2.35rem, 4.2vw, 3.85rem)", lineHeight: 1.1 }}
              >
                Give Your Shopify Store a Stronger Start in 2027.
              </h1>

              <p className="text-base sm:text-lg text-[#EAE0D2] leading-relaxed max-w-xl">
                Make this Christmas an opportunity to improve your store, strengthen customer
                experience and prepare for the year ahead.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <a
                  href="#christmas-services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("christmas-services");
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-4 rounded-xl bg-[#0E241C] hover:bg-[#143327] text-[#FBF7EF] border border-[#D4AF37]/45 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2D779]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight size={17} className="text-[#E6C767]" />
                </a>

                <a
                  href="#claim-offer"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("claim-offer");
                  }}
                  className="btn-shine inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E2BF4E] text-[#1A100B] font-bold text-sm sm:text-base shadow-lg shadow-black/30 transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF7EF]"
                >
                  <span>Claim Your Christmas Offer</span>
                  <Gift size={17} />
                </a>
              </div>

              <div className="pt-5 border-t border-[#D4AF37]/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#D6C7B4]">
                <span>
                  Christmas Store Upgrade:{" "}
                  <span className="line-through text-[#A99782] mr-1.5">$259</span>
                  <span className="font-semibold text-[#F2D779]">$147 USD</span>
                </span>
                <span aria-hidden="true" className="text-[#D4AF37]/50">
                  ·
                </span>
                <span>Shopify Development, SEO &amp; Migration</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-3xl overflow-hidden border border-[#D4AF37]/40 bg-[#281912] shadow-2xl shadow-black/40 aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px] sm:min-h-[380px]">
                <img
                  src="/christmas/hero-banner.webp"
                  alt="Festive dark walnut desk with evergreen gift ribbon and Shopify storefront displayed on laptop"
                  width={1440}
                  height={810}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A100B]/65 via-transparent to-[#1A100B]/15 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHRISTMAS SPECIAL OFFER */}
      <section
        id="christmas-offer"
        className="relative bg-[#FBF7EF] text-[#1A100B] border-b border-[#D4AF37]/30 py-16 md:py-24"
      >
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 flex">
              <div className="relative w-full rounded-3xl overflow-hidden border border-[#D4AF37]/45 bg-[#281912] shadow-xl aspect-[4/3] lg:aspect-auto lg:h-full min-h-[300px]">
                <img
                  src="/christmas/gift-upgrade.webp"
                  alt="Luxury chocolate brown and dark evergreen Christmas gift boxes tied with metallic gold ribbon"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
              <div className="rounded-3xl bg-[#0E241C] text-[#FBF7EF] border border-[#D4AF37]/45 p-8 sm:p-10 md:p-12 shadow-xl space-y-7">
                <div className="space-y-3">
                  <p className="text-xs sm:text-sm font-medium text-[#E6C767] tracking-wide">
                    Seasonal Promotional Package
                  </p>
                  <h2
                    className="font-serif font-bold text-[#FBF7EF] tracking-tight text-balance"
                    style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)", lineHeight: 1.15 }}
                  >
                    Your Christmas Store Upgrade
                  </h2>
                  <p className="text-sm sm:text-base text-[#E5DDD0] leading-relaxed">
                    Start the new year with clarity on what is slowing down your storefront and a
                    focused execution plan across UX, speed, SEO, and theme structure.
                  </p>
                </div>

                <div className="h-px bg-gradient-to-r from-[#D4AF37]/60 via-[#D4AF37]/25 to-transparent" />

                <div className="flex flex-wrap items-end justify-between gap-6 py-1">
                  <div className="space-y-1">
                    <div className="text-xs text-[#C7D3CD] font-medium">
                      Original price
                    </div>
                    <div className="text-2xl font-serif font-semibold text-[#C7D3CD] line-through tabular-nums">
                      $259
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-[#E6C767] font-semibold">
                      Christmas promotional price
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-6xl sm:text-7xl font-serif font-bold text-[#F2D779] tracking-tight tabular-nums leading-none">
                        $147
                      </span>
                      <span className="text-sm font-semibold text-[#E6C767]">USD</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3 pt-1">
                  {upgradeHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#EAE2D6] leading-relaxed"
                    >
                      <CheckCircle2 size={17} className="text-[#E6C767] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href="#claim-offer"
                    onClick={(e) => {
                      e.preventDefault();
                      setHelpTopic(helpOptions[0]);
                      scrollToSection("claim-offer");
                    }}
                    className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E2BF4E] text-[#1A100B] font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF7EF]"
                  >
                    <span>Claim Your Offer</span>
                    <ArrowRight size={17} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES */}
      <section
        id="christmas-services"
        className="relative bg-[#1A100B] text-[#FBF7EF] border-b border-[#D4AF37]/25 py-16 md:py-24"
      >
        <div className="container mx-auto px-6 max-w-7xl space-y-12 md:space-y-14">
          <Reveal className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#E6C767] tracking-wide">
              Shopify Expertise for 2027
            </p>
            <h2
              className="font-serif font-bold text-[#FBF7EF] tracking-tight text-balance"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)", lineHeight: 1.14 }}
            >
              Our Services for Growing Shopify Brands
            </h2>
            <p className="text-sm sm:text-base text-[#DED2C2] leading-relaxed">
              Practical development, migration, and storefront optimization tailored around the exact
              improvements your business needs before and after the holiday season.
            </p>
          </Reveal>

          <div className="h-px bg-gradient-to-r from-[#D4AF37]/50 via-[#D4AF37]/20 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {campaignServices.map((service, idx) => (
              <Reveal key={service.title} delay={idx * 0.06} className="flex">
                <article className="flex flex-col justify-between w-full rounded-3xl overflow-hidden bg-[#24160F] border border-[#D4AF37]/30 hover:border-[#D4AF37]/65 transition-colors">
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E241C] border-b border-[#D4AF37]/25">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        width={880}
                        height={660}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A100B]/55 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="p-7 space-y-4">
                      <div className="flex items-center justify-between gap-3 text-xs font-semibold tabular-nums">
                        <span className="text-[#E6C767]">Service {service.index}</span>
                        <span className="inline-flex items-baseline gap-1.5">
                          <span className="text-[#A99782] line-through">$259</span>
                          <span className="text-[#F2D779]">$147 USD</span>
                        </span>
                      </div>

                      <h3 className="text-xl font-serif font-bold text-[#FBF7EF] leading-snug">
                        $147 - {service.title}
                      </h3>

                      <p className="text-sm text-[#EAE0D2] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="pt-3 border-t border-[#D4AF37]/15">
                        <p className="text-sm text-[#D1C2AE] leading-relaxed">
                          <span className="font-semibold text-[#F2D779]">Value provided: </span>
                          {service.value}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/15 mt-2">
                    <span className="inline-flex items-baseline gap-2 font-serif tabular-nums">
                      <span className="text-xs text-[#A99782] line-through">$259</span>
                      <span className="text-sm font-bold text-[#F2D779]">$147 USD</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setHelpTopic(`$147 - ${service.title}`);
                        scrollToSection("claim-offer");
                      }}
                      className="text-sm font-semibold text-[#E6C767] hover:text-[#FBF7EF] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Claim for $147</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY SHEUN HUB? */}
      <section className="relative bg-[#FBF7EF] text-[#1A100B] border-b border-[#D4AF37]/30 py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center space-y-7">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#7C5A10] tracking-wide">
                  Dedicated Shopify Engineering
                </p>
                <h2
                  className="font-serif font-bold text-[#1A100B] tracking-tight text-balance"
                  style={{ fontSize: "clamp(1.9rem, 3.3vw, 2.85rem)", lineHeight: 1.15 }}
                >
                  Why Sheun Hub?
                </h2>
              </div>

              <div className="space-y-4 text-base text-[#3D2B22] leading-relaxed">
                <p>
                  Sheun Hub is a dedicated Shopify development and e-commerce growth studio focused on
                  helping international online stores migrate cleanly, improve theme architecture,
                  and strengthen buyer conversion paths.
                </p>
                <p>
                  Led by Shopify Partner Emmanuel Adedayo (Sheun), every store engagement is handled
                  with clean Online Store 2.0 code, SEO-conscious URL and schema care, and practical
                  recommendations built around how real customers browse and buy.
                </p>
              </div>

              <div className="h-px bg-[#D4AF37]/35" />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                <div className="space-y-1">
                  <div className="font-semibold text-[#1A100B]">Shopify Development</div>
                  <p className="text-[#574338] leading-relaxed">
                    Clean Liquid sections and reliable Online Store 2.0 structure.
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-[#1A100B]">Careful Migrations</div>
                  <p className="text-[#574338] leading-relaxed">
                    Structured catalog transfers paired with 301 redirect planning.
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-[#1A100B]">Store Improvement</div>
                  <p className="text-[#574338] leading-relaxed">
                    Speed cleanup, technical SEO hygiene, and checkout usability.
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#574338]">
                <a
                  href="https://www.sheun.online"
                  className="hover:text-[#1A100B] underline underline-offset-4 transition-colors"
                >
                  Visit Sheun Hub Website
                </a>
                <span aria-hidden="true" className="text-[#7C5A10]/60">
                  ·
                </span>
                <a
                  href="https://www.linkedin.com/in/sheun-hub-26b876321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1A100B] underline underline-offset-4 transition-colors"
                >
                  <span>View LinkedIn</span>
                  <ExternalLink size={12} className="text-[#7C5A10]" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 flex">
              <div className="relative w-full rounded-3xl overflow-hidden border border-[#D4AF37]/45 bg-[#281912] shadow-xl aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
                <img
                  src="/christmas/workspace-sheun.webp"
                  alt="Sheun Hub Shopify development workspace desk in warm evening light"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. CLAIM YOUR CHRISTMAS OFFER */}
      <section
        id="claim-offer"
        className="relative bg-[#170D08] text-[#FBF7EF] py-20 md:py-28 overflow-hidden"
      >
        <img
          src="/christmas/claim-offer-bg.webp"
          alt=""
          aria-hidden="true"
          width={1440}
          height={810}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#170D08]/85 via-[#1A100B]/70 to-[#170D08]/95 pointer-events-none"
        />

        <div className="container mx-auto px-6 max-w-4xl relative z-10 space-y-10">
          <Reveal className="text-center space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#E6C767] tracking-wide">
              Limited Seasonal Promotional Rate
            </p>
            <h2
              className="font-serif font-bold text-[#FBF7EF] tracking-tight text-balance"
              style={{ fontSize: "clamp(2rem, 3.6vw, 3.15rem)", lineHeight: 1.12 }}
            >
              Claim Your Christmas Offer
            </h2>
            <p className="text-sm sm:text-base text-[#EAE0D2] max-w-2xl mx-auto leading-relaxed">
              Share your store details below to lock in the Christmas Store Upgrade promotional rate
              or request support for your 2027 Shopify project.
            </p>

            <div className="inline-flex flex-wrap items-baseline justify-center gap-4 pt-2">
              <span className="text-lg font-serif text-[#CBBBA6] line-through tabular-nums">
                $259
              </span>
              <span className="text-4xl sm:text-5xl font-serif font-bold text-[#F2D779] tabular-nums">
                $147 USD
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl bg-[#24160F]/95 border border-[#D4AF37]/45 p-7 sm:p-10 md:p-12 shadow-2xl">
              {isSuccess ? (
                <div className="text-center py-8 space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0E241C] border border-[#D4AF37]/50 text-[#F2D779] flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#FBF7EF]">
                    Your Christmas Offer Enquiry Is Confirmed
                  </h3>
                  <p className="text-sm sm:text-base text-[#EAE0D2] max-w-lg mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#F2D779]">{fullName}</span>.
                    Your request for <span className="font-semibold text-[#FBF7EF]">{helpTopic}</span>{" "}
                    regarding <span className="font-semibold text-[#FBF7EF]">{storeUrl}</span> has
                    been sent directly to Sheun Hub (sheunhost@gmail.com). We will review your
                    storefront and reply with your next steps.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setErrorMessage("");
                      setFieldErrors({});
                      setDetails("");
                    }}
                    className="px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E2BF4E] text-[#1A100B] font-bold text-sm transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl bg-[#4A1C1A] border border-[#E58D88]/50 text-[#FCE8E6] text-sm font-medium"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="christmas-full-name"
                        className="block text-sm font-semibold text-[#FBF7EF] mb-2"
                      >
                        Full name *
                      </label>
                      <input
                        id="christmas-full-name"
                        type="text"
                        required
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearFieldError("fullName");
                        }}
                        placeholder="Alex Morgan"
                        className={`w-full rounded-xl px-4 py-3.5 text-sm bg-[#1A100B] text-[#FBF7EF] placeholder:text-[#A99782] border ${
                          fieldErrors.fullName ? "border-[#E58D88]" : "border-[#D4AF37]/35"
                        } focus:outline-none focus:border-[#F2D779]`}
                      />
                      {fieldErrors.fullName && (
                        <p className="text-xs text-[#F7B6B2] mt-1.5">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="christmas-business-email"
                        className="block text-sm font-semibold text-[#FBF7EF] mb-2"
                      >
                        Business email *
                      </label>
                      <input
                        id="christmas-business-email"
                        type="email"
                        required
                        aria-invalid={Boolean(fieldErrors.email)}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError("email");
                        }}
                        placeholder="alex@yourstore.com"
                        className={`w-full rounded-xl px-4 py-3.5 text-sm bg-[#1A100B] text-[#FBF7EF] placeholder:text-[#A99782] border ${
                          fieldErrors.email ? "border-[#E58D88]" : "border-[#D4AF37]/35"
                        } focus:outline-none focus:border-[#F2D779]`}
                      />
                      {fieldErrors.email && (
                        <p className="text-xs text-[#F7B6B2] mt-1.5">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="christmas-store-url"
                        className="block text-sm font-semibold text-[#FBF7EF] mb-2"
                      >
                        Store URL *
                      </label>
                      <input
                        id="christmas-store-url"
                        type="url"
                        required
                        aria-invalid={Boolean(fieldErrors.storeUrl)}
                        value={storeUrl}
                        onChange={(e) => {
                          setStoreUrl(e.target.value);
                          clearFieldError("storeUrl");
                        }}
                        placeholder="https://yourstore.com"
                        className={`w-full rounded-xl px-4 py-3.5 text-sm bg-[#1A100B] text-[#FBF7EF] placeholder:text-[#A99782] border ${
                          fieldErrors.storeUrl ? "border-[#E58D88]" : "border-[#D4AF37]/35"
                        } focus:outline-none focus:border-[#F2D779]`}
                      />
                      {fieldErrors.storeUrl && (
                        <p className="text-xs text-[#F7B6B2] mt-1.5">{fieldErrors.storeUrl}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="christmas-help-topic"
                        className="block text-sm font-semibold text-[#FBF7EF] mb-2"
                      >
                        What do you need help with?
                      </label>
                      <select
                        id="christmas-help-topic"
                        value={helpTopic}
                        onChange={(e) => setHelpTopic(e.target.value)}
                        className="w-full rounded-xl px-4 py-3.5 text-sm bg-[#1A100B] text-[#FBF7EF] border border-[#D4AF37]/35 focus:outline-none focus:border-[#F2D779]"
                      >
                        {helpOptions.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-[#1A100B] text-[#FBF7EF]"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="christmas-details"
                      className="block text-sm font-semibold text-[#FBF7EF] mb-2"
                    >
                      Additional project details (optional)
                    </label>
                    <textarea
                      id="christmas-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your current platform, key challenges, or goals heading into 2027..."
                      className="w-full rounded-xl px-4 py-3.5 text-sm bg-[#1A100B] text-[#FBF7EF] placeholder:text-[#A99782] border border-[#D4AF37]/35 focus:outline-none focus:border-[#F2D779]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-shine w-full py-4 px-8 rounded-xl bg-[#D4AF37] hover:bg-[#E2BF4E] text-[#1A100B] font-bold text-base shadow-xl shadow-black/30 transition-colors flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed min-h-[52px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send size={17} />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#D6C7B4]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-[#E6C767]" />
                      <span>Direct reply from sheunhost@gmail.com</span>
                    </span>
                    <span aria-hidden="true" className="text-[#D4AF37]/45">
                      ·
                    </span>
                    <span>Christmas Offer: $147 USD</span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
