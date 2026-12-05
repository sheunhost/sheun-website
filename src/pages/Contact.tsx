import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Gift, Star, ArrowRight, Zap, Palette, Layout, Info } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import { useState, FormEvent } from "react";
import ScrollReveal from "../components/ScrollReveal";
import { GmailIcon, LinkedInIcon } from "../components/icons/SocialIcons";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";
import { submitWeb3Form, isValidEmail, isLikelyValidUrl, trackFormConversion } from "../lib/formSubmit";

export default function Contact() {
  const [isAuditSuccess, setIsAuditSuccess] = useState(false);
  const [isAuditSubmitting, setIsAuditSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const handleAuditSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isAuditSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const newErrors: Record<string, string> = {};

    const storeUrl = ((formData.get("store_url") as string) || "").trim();
    if (!isLikelyValidUrl(storeUrl)) {
      newErrors.store_url = "Please provide a valid store URL (e.g. yourbrand.com).";
    }

    const email = ((formData.get("email") as string) || "").trim();
    if (!isValidEmail(email)) {
      newErrors.email_audit = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    setSubmissionError(null);
    if (Object.keys(newErrors).length > 0) return;

    setIsAuditSubmitting(true);

    const submissionDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });

    const formattedMessage = `NEW FREE STORE VIDEO AUDIT REQUEST - SHEUN HUB\n\nStore URL: ${storeUrl}\nContact Email: ${email}\nSubmission Date: ${submissionDate}`;

    const result = await submitWeb3Form({
      subject: `New Free Store Audit Request - ${storeUrl}`,
      fromName: "Sheun Hub Free Audit",
      name: storeUrl,
      email,
      message: formattedMessage,
      fields: {
        store_url: storeUrl
      }
    });

    setIsAuditSubmitting(false);

    if (result.success) {
      setIsAuditSuccess(true);
      trackFormConversion();
      form.reset();
    } else {
      setSubmissionError(result.message);
    }
  };

  return (
    <PageWrapper 
      title="Contact Sheun Hub | Shopify Migration & Development Studio" 
      description="Contact Sheun Hub for Shopify migration quotes, custom Online Store 2.0 development, technical troubleshooting, or SEO and speed optimization across the US, UK, Canada, Australia, and Europe."
      keywords="Contact Sheun Hub, Shopify Migration Quote, Hire Shopify Developer, Shopify SEO consultation, Shopify Partner"
      canonical="/contact"
      schema={{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Sheun Hub - Shopify Migration & Development",
        "url": "https://www.sheun.online/contact",
        "description": "Get in touch with Sheun Hub for Shopify migration, store development, maintenance, or performance optimization.",
        "mainEntity": {
          "@type": "Person",
          "name": "Emmanuel Adedayo",
          "email": "sheunhost@gmail.com",
          "url": "https://www.sheun.online/about"
        }
      }}
    >
      {/* Contact Hero */}
      <section className="page-hero-padding pb-32 bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 opacity-30" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/2 opacity-20" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl space-y-20">
            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm shadow-2xl"
              >
                <div className="w-2 h-2 rounded-full bg-[#A78BFA] animate-pulse" />
                <span className="text-[#C4B5FD] text-[10px] font-bold uppercase tracking-[0.4em]">Available for Projects</span>
              </motion.div>
              
              <motion.h1 
                className="hero-h1 font-bold text-white tracking-tight"
              >
                <motion.span initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="block">Start your Shopify</motion.span>
                <motion.span initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="italic font-serif font-light text-white/75 block ml-[0.1em]">project.</motion.span>
              </motion.h1>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end"
            >
              <p className="text-white/80 text-2xl md:text-3xl leading-snug max-w-xl font-serif italic">
                From platform migrations to custom store builds and technical repairs, we are ready to review your store and scope a clear path forward.
              </p>
              <div className="flex flex-wrap gap-8 lg:justify-end">
                <div className="space-y-2">
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Timezone</p>
                  <p className="text-white text-xl font-bold flex items-center gap-2">WAT <span className="text-white/70 font-medium">UTC+1</span></p>
                </div>
                <div className="w-px h-12 bg-white/10 hidden md:block" />
                <div className="space-y-2">
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Markets Served</p>
                  <p className="text-white text-xl font-bold">US · UK · CA · AU · EU</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content: Bento Info + Master Form */}
      <ScrollReveal>
        <section className="py-32 bg-white dark:bg-navy relative" id="contact-form">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left: Interactive Bento Info */}
            <div className="lg:col-span-5 space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Primary Contact: Email */}
                <motion.a
                  href="mailto:sheunhost@gmail.com"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="sm:col-span-2 group relative p-10 bg-navy dark:bg-white/5 dark:border dark:border-white/10 text-white rounded-[40px] overflow-hidden shadow-2xl transition-all hover:bg-navy/95 dark:hover:bg-white/10"
                >
                  <div className="absolute top-0 right-0 p-10 opacity-20 group-hover:opacity-40 transition-opacity">
                    <GmailIcon className="w-[120px] h-[120px] text-[#EA4335]" />
                  </div>
                  <div className="relative z-10 space-y-10">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md overflow-hidden">
                      <GmailIcon className="w-8 h-8 text-[#EA4335]" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-4xl font-bold tracking-tighter">Email us directly.</h3>
                      <p className="text-white/80 text-lg font-serif italic">For deep project discussions and formal quotes.</p>
                      <div className="pt-6 flex items-center gap-4 text-[#A78BFA] font-bold text-xl">
                        sheunhost@gmail.com <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </div>
                </motion.a>

                {/* Secondary Contact: LinkedIn */}
                <motion.a
                  href="https://www.linkedin.com/in/sheun-hub-26b876321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 p-8 bg-light dark:bg-white/5 rounded-[40px] border border-navy/5 dark:border-white/10 hover:border-[#6D28D9]/50 transition-all group"
                >
                  <div className="space-y-10">
                    <div className="w-14 h-14 bg-white dark:bg-white/10 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-[#6D28D9] transition-colors overflow-hidden">
                      <LinkedInIcon className="w-8 h-8 text-[#0A66C2]" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-navy dark:text-white font-bold text-xl uppercase tracking-tighter">LinkedIn</p>
                      <p className="text-[#475569] dark:text-white/75 text-sm font-medium tracking-tight">Professional network & insights.</p>
                    </div>
                  </div>
                </motion.a>

                {/* Branding Card */}
                <div className="sm:col-span-2 p-10 bg-[#6D28D9] text-white rounded-[40px] flex items-center justify-between shadow-xl">
                  <div className="space-y-2">
                    <div className="text-white font-bold text-2xl tracking-tighter leading-none">Sheun Hub®</div>
                    <p className="text-white/85 text-xs font-bold uppercase tracking-widest">Shopify Development</p>
                  </div>
                  <div className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full animate-ping" />
                  </div>
                </div>
              </div>

              {/* Trust Badge / FAQ Micro */}
              <div className="p-12 space-y-8 bg-light dark:bg-white/5 rounded-[40px] border border-navy/5 dark:border-white/10 border-dashed">
                <h3 className="text-2xl font-bold text-navy dark:text-white tracking-tight">What to expect?</h3>
                <div className="space-y-6">
                  {[
                    "Response within 24 business hours",
                    "Detailed technical breakdown",
                    "Fixed-price quote with milestones",
                    "Direct access to the developer"
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4 text-navy/80 dark:text-white/80 text-sm font-medium">
                      <CheckCircle2 className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0" size={20} />
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Adaptive Project Enquiry Form */}
            <div className="lg:col-span-7 bg-white dark:bg-navy">
              <div className="relative group">
                <div className="absolute -inset-[1px] bg-gradient-to-tr from-green/20 via-navy/5 to-white dark:from-green/30 dark:via-white/5 dark:to-transparent rounded-[44px] group-hover:from-green/40 transition-all" />
                <div className="relative bg-white dark:bg-navy-light dark:border dark:border-white/10 p-8 md:p-14 rounded-[40px] shadow-2xl">
                  <ProjectEnquiryForm
                    heading="Start a project."
                    subheading="Select a migration or development service below so we can prepare an accurate proposal."
                    ctaLabel="Request Project Proposal"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>

      {/* Direct Audit CTA - High Impact */}
      <ScrollReveal>
        <section className="py-24 bg-light dark:bg-navy overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/50 dark:bg-white/5 border border-navy/5 dark:border-white/10 rounded-[60px] overflow-hidden shadow-sm">
            
            {/* CTA Content */}
            <div className="p-16 md:p-24 space-y-12 bg-white dark:bg-navy-light flex flex-col justify-center">
              <div className="w-20 h-20 bg-[#6D28D9] rounded-3xl flex items-center justify-center text-white shadow-xl rotate-3">
                <Gift size={40} />
              </div>
              <div className="space-y-6">
                <h2 className="text-5xl md:text-7xl font-bold text-navy dark:text-white leading-none tracking-tighter">
                  Free store <br />
                  <span className="italic font-serif font-light text-[#475569] dark:text-white/75">video audit.</span>
                </h2>
                <p className="text-[#334155] dark:text-white/80 text-2xl font-serif italic leading-snug">
                  Not sure what's broken? Send us your link and we'll record a personalized 5-minute audit of your conversion leaks.
                </p>
              </div>
              <div className="flex flex-wrap gap-8">
                {[
                  { label: "Design", icon: Palette },
                  { label: "Performance", icon: Zap },
                  { label: "UX Bottlenecks", icon: Layout }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[#475569] dark:text-white/75 font-bold uppercase tracking-widest text-[10px]">
                    <item.icon size={16} className="text-[#6D28D9] dark:text-[#A78BFA]" /> {item.label}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Form */}
            <div className="p-16 md:p-24 bg-navy dark:bg-white/5 text-white relative">
              <div className="absolute inset-0 bg-green/5 opacity-50" />
              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  {!isAuditSuccess ? (
                    <motion.form 
                      key="audit-form"
                      noValidate
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onSubmit={handleAuditSubmit} 
                      className="space-y-10"
                    >
                      <div className="space-y-8">
                        <div className="space-y-4">
                          <label htmlFor="audit-store-url" className="text-[10px] font-bold text-white/80 uppercase tracking-[0.4em]">Store URL *</label>
                          <input
                            id="audit-store-url"
                            type="text"
                            name="store_url"
                            required
                            aria-invalid={Boolean(errors.store_url)}
                            onChange={() => {
                              if (errors.store_url) setErrors(prev => ({ ...prev, store_url: "" }));
                              if (submissionError) setSubmissionError(null);
                            }}
                            placeholder="yourbrand.com"
                            className={`w-full bg-white/5 border rounded-2xl py-6 px-10 text-white placeholder:text-white/60 font-medium outline-none focus:border-[#A78BFA] transition-all ${errors.store_url ? 'border-red-400' : 'border-white/15'}`}
                          />
                          {errors.store_url && <p className="text-red-300 text-xs font-semibold pl-4">{errors.store_url}</p>}
                        </div>
                        <div className="space-y-4">
                          <label htmlFor="audit-email" className="text-[10px] font-bold text-white/80 uppercase tracking-[0.4em]">Contact Email *</label>
                          <input
                            id="audit-email"
                            type="email"
                            name="email"
                            required
                            aria-invalid={Boolean(errors.email_audit)}
                            onChange={() => {
                              if (errors.email_audit) setErrors(prev => ({ ...prev, email_audit: "" }));
                              if (submissionError) setSubmissionError(null);
                            }}
                            placeholder="hello@yoursite.com"
                            className={`w-full bg-white/5 border rounded-2xl py-6 px-10 text-white placeholder:text-white/60 font-medium outline-none focus:border-[#A78BFA] transition-all ${errors.email_audit ? 'border-red-400' : 'border-white/15'}`}
                          />
                          {errors.email_audit && <p className="text-red-300 text-xs font-semibold pl-4">{errors.email_audit}</p>}
                        </div>
                      </div>
                      {submissionError && (
                        <motion.div 
                          role="alert"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="bg-red-500/15 border border-red-400/30 text-red-200 p-4 rounded-2xl text-sm font-medium flex items-center gap-3"
                        >
                          <Info size={18} className="shrink-0" /> <span>{submissionError}</span>
                        </motion.div>
                      )}
                      <button 
                        type="submit" 
                        disabled={isAuditSubmitting}
                        className="w-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white py-8 rounded-full font-bold text-xl hover:scale-[1.02] active:scale-95 transition-all shadow-2xl flex items-center justify-center gap-4 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isAuditSubmitting ? (
                          <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>Claim Our Free Audit <Gift size={24} /></>
                        )}
                      </button>
                      <p className="text-white/75 text-xs text-center font-serif italic">Limited to 5 stores per week. No commitment required.</p>
                    </motion.form>
                  ) : (
                    <motion.div 
                      key="audit-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10 space-y-10"
                    >
                      <div className="w-32 h-32 bg-white/10 text-[#A78BFA] rounded-full flex items-center justify-center mx-auto">
                        <Star size={64} className="fill-[#A78BFA]" />
                      </div>
                      <div className="space-y-6">
                        <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Congratulations! Audit Claimed!</h3>
                        <p className="text-white/80 text-lg leading-relaxed">
                          Your request was successfully submitted. A confirmation from <span className="font-bold text-white">sheunhost@gmail.com</span> will be sent to you shortly. We will have your audit ready and sent to your inbox within 24-48 hours. Here is what happens next:
                        </p>
                        <div className="flex flex-col gap-3 text-left max-w-xs mx-auto text-white/80 text-xs">
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                            <span>Deep UX analysis of your home & product pages.</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                            <span>Speed performance bottleneck identification.</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                            <span>3 actionable conversion hacks you can use today.</span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAuditSuccess(false);
                          setSubmissionError(null);
                          setErrors({});
                        }}
                        className="text-white/75 font-bold text-[10px] uppercase tracking-[0.4em] hover:text-white transition-colors cursor-pointer"
                      >
                        Audit another store
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
      {/* FAQ Section */}
      <ScrollReveal>
        <section className="py-32 bg-white dark:bg-navy">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto space-y-20">
              <div className="text-center space-y-6">
                <h2 className="text-5xl md:text-7xl font-bold text-navy dark:text-white tracking-tighter">Common Questions.</h2>
                <p className="text-navy/60 dark:text-white/70 text-xl font-serif italic leading-relaxed">
                  Everything you need to know before we start your project.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                {[
                  {
                    q: "How do I get started?",
                    a: "The first step is to fill out the contact form or store audit request. I'll review your details and send you a custom project proposal within 24 hours."
                  },
                  {
                    q: "How long does a build take?",
                    a: "A standard custom build typically takes 2 to 4 weeks. Smaller migrations or speed optimizations are often completed in 7 to 10 days."
                  },
                  {
                    q: "What are your rates?",
                    a: "Projects are quoted as fixed-price based on scope. My goal is to provide a transparent investment with a clear ROI, not unpredictable hourly bills."
                  },
                  {
                    q: "Are you a certified Shopify Partner?",
                    a: "Yes, I am a registered Shopify Partner with full access to the platform's specialized tools and collaborator channels."
                  },
                  {
                    q: "Do you work with startups?",
                    a: "Absolutely. I work with both established brands and high-potential startups. If your business plan is solid, I'm happy to help you scale."
                  }
                ].map((faq, i) => (
                  <div key={i} className="space-y-4">
                    <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight">{faq.q}</h3>
                    <p className="text-navy/60 dark:text-white/70 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

    </PageWrapper>
  );
}
