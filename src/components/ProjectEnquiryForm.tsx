import { useState, useEffect, useId, FormEvent } from "react";
import { CheckCircle2, Send, AlertCircle, ShieldCheck } from "lucide-react";
import { serviceCategories, individualServices, categoryOrder } from "../data/serviceArchitecture";
import { submitWeb3Form, isValidEmail, trackFormConversion } from "../lib/formSubmit";

interface ProjectEnquiryFormProps {
  defaultService?: string;
  defaultCategory?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  compact?: boolean;
}

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "European Union",
  "Other International"
];

const sourcePlatforms = [
  "WooCommerce",
  "Wix",
  "WordPress",
  "Squarespace",
  "Etsy",
  "Other / Custom Platform"
];

const productCountRanges = [
  "Under 50 products",
  "50 to 250 products",
  "250 to 1,000 products",
  "1,000 to 5,000 products",
  "5,000+ products"
];

const timelines = [
  "As soon as possible",
  "Within 2 to 4 weeks",
  "Within 1 to 2 months",
  "Planning for upcoming quarter"
];

export default function ProjectEnquiryForm({
  defaultService = "Shopify Migration (General)",
  heading = "Request a Project Quote",
  subheading = "Share your store goals and technical scope. We respond directly within 1 business day.",
  ctaLabel = "Submit Project Enquiry",
  compact = false
}: ProjectEnquiryFormProps) {
  const formId = useId();
  const resolvedDefaultService =
    individualServices[defaultService]?.title || defaultService;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("United States");
  const [storeUrl, setStoreUrl] = useState("");
  const [selectedService, setSelectedService] = useState(resolvedDefaultService);
  const [currentPlatform, setCurrentPlatform] = useState("WooCommerce");
  const [productCount, setProductCount] = useState("50 to 250 products");
  const [integrations, setIntegrations] = useState("");
  const [timeline, setTimeline] = useState("Within 2 to 4 weeks");
  const [details, setDetails] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const resolved = individualServices[defaultService]?.title || defaultService;
    setSelectedService(resolved);
    if (resolved.toLowerCase().includes("woocommerce")) setCurrentPlatform("WooCommerce");
    else if (resolved.toLowerCase().includes("wix")) setCurrentPlatform("Wix");
    else if (resolved.toLowerCase().includes("wordpress")) setCurrentPlatform("WordPress");
    else if (resolved.toLowerCase().includes("squarespace")) setCurrentPlatform("Squarespace");
    else if (resolved.toLowerCase().includes("etsy")) setCurrentPlatform("Etsy");
  }, [defaultService]);

  const isMigrationSelected =
    selectedService.toLowerCase().includes("migration") ||
    selectedService.toLowerCase().includes("to shopify");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMsg("");
    const newErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      newErrors.name = "Please enter your full name.";
    }
    if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid business email address.";
    }
    if (details.trim().length < 10) {
      newErrors.details = "Please share a brief overview of your project goals (at least 10 characters).";
    }

    setFieldErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setErrorMsg("Please correct the highlighted fields below.");
      return;
    }

    setIsSubmitting(true);

    const submissionDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });

    const migrationSection = isMigrationSelected
      ? `Current Platform: ${currentPlatform}\nEstimated Product Count: ${productCount}\n`
      : "";

    const formattedMessage = `NEW PROJECT ENQUIRY - SHEUN HUB\n\nClient Name: ${name.trim()}\nBusiness Email: ${email.trim()}\nCountry / Region: ${country}\nStore / Website URL: ${storeUrl.trim() || "Not provided"}\nSelected Service: ${selectedService}\n${migrationSection}Required Integrations / Apps: ${integrations.trim() || "None specified"}\nExpected Timeline: ${timeline}\n\nProject Details:\n${details.trim()}\n\nSubmission Date: ${submissionDate}`;

    const result = await submitWeb3Form({
      subject: `Project Enquiry: ${selectedService} - ${name.trim()}`,
      fromName: "Sheun Hub Project Enquiry",
      name: name.trim(),
      email: email.trim(),
      message: formattedMessage,
      fields: {
        "Client Name": name.trim(),
        "Business Email": email.trim(),
        Country: country,
        "Website URL": storeUrl.trim() || "Not provided",
        "Service Required": selectedService,
        ...(isMigrationSelected
          ? {
              "Current Platform": currentPlatform,
              "Product Count": productCount
            }
          : {}),
        "Required Integrations": integrations.trim() || "None specified",
        "Expected Timeline": timeline
      }
    });

    setIsSubmitting(false);

    if (result.success) {
      setIsSuccess(true);
      trackFormConversion();
    } else {
      setErrorMsg(result.message);
    }
  };

  if (isSuccess) {
    return (
      <div className="rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 p-8 md:p-10 text-center space-y-5 shadow-lg">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <CheckCircle2 size={34} />
        </div>
        <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white">Enquiry Received</h3>
        <p className="text-sm sm:text-base text-[#475569] dark:text-white/70 max-w-lg mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-[#0F172A] dark:text-white">{name}</span>. Your project details for{" "}
          <span className="font-semibold text-[#6D28D9] dark:text-[#A78BFA]">{selectedService}</span> have been sent to{" "}
          <span className="font-semibold">sheunhost@gmail.com</span>. We will review your scope and reply directly.
        </p>
        <button
          type="button"
          onClick={() => {
            setIsSuccess(false);
            setErrorMsg("");
            setFieldErrors({});
            setDetails("");
          }}
          className="px-6 py-3 rounded-xl bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] text-sm font-bold hover:opacity-90 transition-opacity cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-3xl bg-white dark:bg-navy border border-[#E2E8F0] dark:border-white/10 shadow-xl ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      } space-y-6`}
    >
      <div className="space-y-2">
        <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight">
          {heading}
        </h3>
        <p className="text-sm text-[#475569] dark:text-white/70 leading-relaxed">
          {subheading}
        </p>
      </div>

      {errorMsg && (
        <div role="alert" className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-start gap-2.5">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-name`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
            Name *
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors(prev => ({ ...prev, name: "" }));
              if (errorMsg) setErrorMsg("");
            }}
            className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/5 border ${fieldErrors.name ? "border-red-500" : "border-[#E2E8F0] dark:border-white/10"} text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-white/50 focus:outline-none focus:border-[#6D28D9]`}
          />
          {fieldErrors.name && <p className="text-red-600 dark:text-red-400 text-xs">{fieldErrors.name}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-email`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
            Business Email *
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="you@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors(prev => ({ ...prev, email: "" }));
              if (errorMsg) setErrorMsg("");
            }}
            className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/5 border ${fieldErrors.email ? "border-red-500" : "border-[#E2E8F0] dark:border-white/10"} text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-white/50 focus:outline-none focus:border-[#6D28D9]`}
          />
          {fieldErrors.email && <p className="text-red-600 dark:text-red-400 text-xs">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-country`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
            Country / Region *
          </label>
          <select
            id={`${formId}-country`}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#6D28D9]"
          >
            {countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-url`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
            Current Store / Website URL
          </label>
          <input
            id={`${formId}-url`}
            type="text"
            placeholder="https://yourstore.com"
            value={storeUrl}
            onChange={(e) => setStoreUrl(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-white/50 focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor={`${formId}-service`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
            Service Required *
          </label>
          <select
            id={`${formId}-service`}
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#6D28D9]"
          >
            <option value="Shopify Migration (General)">Shopify Migration (General)</option>
            {categoryOrder.map((catId) => {
              const cat = serviceCategories[catId];
              return (
                <optgroup key={cat.id} label={cat.name}>
                  <option value={`${cat.name} (Category Overview)`}>{cat.name} (General Scope)</option>
                  {cat.serviceIds.map((svcId) => {
                    const svc = individualServices[svcId];
                    if (!svc) return null;
                    return (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    );
                  })}
                </optgroup>
              );
            })}
            <option value="48-Hour Shopify SEO Sprint">48-Hour Shopify SEO Sprint</option>
            <option value="Shopify Store Audit">Shopify Store Audit</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${formId}-timeline`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
            Expected Timeline
          </label>
          <select
            id={`${formId}-timeline`}
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#6D28D9]"
          >
            {timelines.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Conditional Migration Fields */}
      {isMigrationSelected && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#6D28D9]/5 dark:bg-[#8B5CF6]/10 border border-[#6D28D9]/20 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor={`${formId}-platform`} className="block text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              Current Platform
            </label>
            <select
              id={`${formId}-platform`}
              value={currentPlatform}
              onChange={(e) => setCurrentPlatform(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#6D28D9]"
            >
              {sourcePlatforms.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`${formId}-product-count`} className="block text-xs font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#A78BFA]">
              Approximate Product Count
            </label>
            <select
              id={`${formId}-product-count`}
              value={productCount}
              onChange={(e) => setProductCount(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#0B132B] border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#6D28D9]"
            >
              {productCountRanges.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor={`${formId}-integrations`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
          Required Apps or Integrations (Optional)
        </label>
        <input
          id={`${formId}-integrations`}
          type="text"
          placeholder="e.g. Klaviyo, Recharge, Judge.me, ERP sync, multi-currency"
          value={integrations}
          onChange={(e) => setIntegrations(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/5 border border-[#E2E8F0] dark:border-white/10 text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-white/50 focus:outline-none focus:border-[#6D28D9]"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${formId}-details`} className="block text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-white/70">
          Project Details &amp; Goals *
        </label>
        <textarea
          id={`${formId}-details`}
          rows={compact ? 3 : 4}
          required
          aria-invalid={Boolean(fieldErrors.details)}
          placeholder="Describe your current setup, target outcomes, key challenges, or specific Shopify tasks needed..."
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
            if (fieldErrors.details) setFieldErrors(prev => ({ ...prev, details: "" }));
            if (errorMsg) setErrorMsg("");
          }}
          className={`w-full px-4 py-3 rounded-xl bg-[#F8FAFC] dark:bg-white/5 border ${fieldErrors.details ? "border-red-500" : "border-[#E2E8F0] dark:border-white/10"} text-sm text-[#0F172A] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-white/50 focus:outline-none focus:border-[#6D28D9] resize-y`}
        />
        {fieldErrors.details && <p className="text-red-600 dark:text-red-400 text-xs">{fieldErrors.details}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-shine w-full py-4 px-6 rounded-2xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-base transition-all shadow-lg shadow-[#6D28D9]/25 flex items-center justify-center gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        <span>{isSubmitting ? "Sending Enquiry..." : ctaLabel}</span>
        <Send size={18} />
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[#475569] dark:text-white/60">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-400" />
          Sent directly to Sheun Hub (sheunhost@gmail.com)
        </span>
        <span>Or book a free 30-min discovery call anytime</span>
      </div>
    </form>
  );
}
