import { motion } from "framer-motion";
import { CheckCircle2, Zap, Target, DollarSign, ArrowRight, MessageSquare, Clock, ShieldCheck, ChevronLeft, ChevronRight, ChevronDown, Info } from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import Reveal from "../components/motion/Reveal";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";

export default function Apply() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get("service") || undefined;

  const scrollVideos = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : window.innerWidth * 0.35;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <PageWrapper 
      title="Request a Shopify Migration or Development Quote | Sheun Hub" 
      description="Request a tailored project quote for Shopify migration, Online Store 2.0 development, technical troubleshooting, or SEO and speed optimization with Sheun Hub."
      keywords="Request Shopify Quote, Shopify Migration Quote, Hire Shopify Developer, Shopify Partner, Sheun Hub"
      canonical="/apply"
      schema={{
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Request a Project Quote with Sheun Hub",
        "description": "Submit your migration or Shopify development scope to receive a tailored proposal from Sheun Hub.",
        "url": "https://www.sheun.online/apply"
      }}
    >
      {/* Trust-Building Hero */}
      <section className="page-hero-padding pb-20 bg-navy-gradient relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_rgba(103,255,193,0.15)_0%,_transparent_70%)]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-[#8B5CF6]/15 px-4 py-2 rounded-full border border-[#8B5CF6]/30 mb-4">
              <span className="text-[10px] font-bold text-[#C4B5FD] uppercase tracking-widest">Sheun Hub · Shopify Partner Studio</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
              Request a <span className="text-[#A78BFA] italic font-serif">Shopify Migration</span> or Store Development Quote.
            </h1>
            
            <p className="text-white/80 text-lg md:text-2xl font-serif italic max-w-3xl mx-auto mb-10">
              Share your current platform, catalog details, and technical goals below. We serve international e-commerce businesses across the US, UK, Canada, Australia, and Europe.
            </p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex justify-center pb-2"
            >
              <button 
                type="button"
                onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-shine group bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-3 shadow-xl border border-white/15 cursor-pointer"
              >
                Start Your Project Brief <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 mb-4">
              <div className="flex items-center gap-2 text-white/85 text-xs font-bold uppercase tracking-widest bg-white/10 py-2 px-4 rounded-full border border-white/15">
                <CheckCircle2 size={15} className="text-[#A78BFA]" />
                <span>Platform Migrations</span>
              </div>
              <div className="flex items-center gap-2 text-white/85 text-xs font-bold uppercase tracking-widest bg-white/10 py-2 px-4 rounded-full border border-white/15">
                <CheckCircle2 size={15} className="text-[#A78BFA]" />
                <span>Online Store 2.0</span>
              </div>
              <div className="flex items-center gap-2 text-white/85 text-xs font-bold uppercase tracking-widest bg-white/10 py-2 px-4 rounded-full border border-white/15">
                <CheckCircle2 size={15} className="text-[#A78BFA]" />
                <span>Technical SEO &amp; QA</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capability Strip */}
      <Reveal>
        <section className="bg-white dark:bg-navy border-b border-navy/5 dark:border-white/5 py-10">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-60">
              <span className="font-black text-lg tracking-wider text-navy dark:text-white">SHOPIFY PARTNER</span>
              <span className="font-black text-lg tracking-wider text-navy dark:text-white">STRUCTURED MIGRATIONS</span>
              <span className="font-black text-lg tracking-wider text-navy dark:text-white">DIRECT COMMUNICATION</span>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Why Choose Section for Ad Traffic Context */}
      <Reveal>
        <section className="py-24 bg-white dark:bg-navy">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Reveal delay={0}>
                <div className="bg-light dark:bg-white/5 p-8 rounded-2xl border border-navy/5 dark:border-white/5 hover:-translate-y-2 transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-[#6D28D9] text-white rounded-xl flex items-center justify-center mb-6">
                    <Zap size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight mb-3">Lightning Fast</h3>
                  <p className="text-navy/75 dark:text-white/75 leading-relaxed font-serif text-sm">Most themes drag down conversion with bloated code. I build lightweight, ultra-fast experiences that pass Google Core Web Vitals with flying colors.</p>
                </div>
              </Reveal>
              
              <Reveal delay={0.08}>
                <div className="bg-light dark:bg-white/5 p-8 rounded-2xl border border-navy/5 dark:border-white/5 hover:-translate-y-2 transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-[#6D28D9] text-white rounded-xl flex items-center justify-center mb-6">
                    <Target size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight mb-3">CRO Engineering</h3>
                  <p className="text-navy/75 dark:text-white/75 leading-relaxed font-serif text-sm">Traffic isn't cheap. Every design decision I make is focused on removing friction to maximize your Add-To-Cart and Checkout completion rates.</p>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="bg-light dark:bg-white/5 p-8 rounded-2xl border border-navy/5 dark:border-white/5 hover:-translate-y-2 transition-all duration-300 h-full">
                  <div className="w-12 h-12 bg-[#6D28D9] text-white rounded-xl flex items-center justify-center mb-6">
                    <DollarSign size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight mb-3">Revenue Focused</h3>
                  <p className="text-navy/75 dark:text-white/75 leading-relaxed font-serif text-sm">I don't just 'make things look pretty'. I organize product architecture, up-sells, and cross-sells to actively increase your Average Order Value (AOV).</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Qualification Form - Moved Higher */}
      <Reveal>
        <section className="py-32 bg-light dark:bg-white/5 relative" id="apply-form">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-navy" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Qualification Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
              <div className="p-10 bg-[#6D28D9]/5 rounded-[40px] border border-[#6D28D9]/20 space-y-6 relative overflow-hidden group hover:bg-[#6D28D9]/10 transition-colors">
                <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
                  <CheckCircle2 size={80} className="text-[#6D28D9] dark:text-[#A78BFA]" />
                </div>
                <div className="relative z-10 space-y-4">
                  <h3 className="text-2xl font-bold text-navy dark:text-white tracking-tight">The Right Fit</h3>
                  <ul className="space-y-3">
                    {[
                      "You value quality over the lowest price.",
                      "You have an established brand or solid plan.",
                      "You see e-commerce as an investment.",
                      "You want a direct partner, not an agency."
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-navy/80 dark:text-white/80 text-sm font-medium">
                        <CheckCircle2 className="text-[#6D28D9] dark:text-[#A78BFA] shrink-0" size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-10 bg-navy/5 rounded-[40px] border border-navy/10 dark:border-white/10 space-y-6 relative overflow-hidden group hover:bg-navy/10 transition-colors">
                <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12 group-hover:rotate-0 transition-transform text-red-500">
                  <Info size={80} />
                </div>
                <div className="relative z-10 space-y-4">
                  <h3 className="text-2xl font-bold text-navy dark:text-white tracking-tight">Not a Fit</h3>
                  <ul className="space-y-3">
                    {[
                      "You're looking for the 'cheapest' fix.",
                      "You're not ready to invest in growth.",
                      "You expect complex builds in 24 hours.",
                      "You want a 'get rich quick' scheme."
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-[#475569] dark:text-white/75 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-navy/40 dark:bg-white/40 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex justify-center mb-8 hidden md:flex"
            >
              <ChevronDown size={48} className="text-navy dark:text-white opacity-30" />
            </motion.div>
            <div className="bg-white dark:bg-navy p-8 md:p-14 rounded-3xl border border-navy/10 dark:border-white/10 shadow-xl relative overflow-hidden">
              <ProjectEnquiryForm
                defaultService={initialServiceId}
                heading="Project & Migration Brief"
                subheading="Choose your service category below. Additional catalog fields will appear automatically if you are requesting a Shopify migration."
                ctaLabel="Submit Project Enquiry"
              />
            </div>
          </div>
        </div>
        </section>
      </Reveal>

      {/* Video Previews */}
      <Reveal>
        <section className="bg-white dark:bg-navy border-b border-navy/5 dark:border-white/5 py-24">
          <div className="container mx-auto px-6">
            <div className="relative text-center mb-16 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-navy dark:text-white tracking-tighter">Storefront Walkthroughs.</h2>
              <p className="text-navy/60 dark:text-white/60 font-serif italic text-xl max-w-2xl mx-auto">
                Watch short walkthroughs demonstrating Shopify store builds, layout adjustments, and technical implementations.
              </p>
              <div className="absolute top-1/2 -translate-y-1/2 right-0 hidden md:flex items-center gap-4">
                <button type="button" onClick={() => scrollVideos('left')} className="p-4 bg-navy dark:bg-white/15 text-white rounded-full hover:bg-[#6D28D9] dark:hover:bg-[#6D28D9] hover:text-white transition-all duration-300 shadow-xl cursor-pointer" aria-label="Previous videos">
                  <ChevronLeft size={24} />
                </button>
                <button type="button" onClick={() => scrollVideos('right')} className="p-4 bg-navy dark:bg-white/15 text-white rounded-full hover:bg-[#6D28D9] dark:hover:bg-[#6D28D9] hover:text-white transition-all duration-300 shadow-xl cursor-pointer" aria-label="Next videos">
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
            <div className="md:hidden flex justify-center gap-4 mb-8">
              <button type="button" onClick={() => scrollVideos('left')} className="p-4 bg-navy dark:bg-white/15 text-white rounded-full hover:bg-[#6D28D9] dark:hover:bg-[#6D28D9] hover:text-white transition-all duration-300 shadow-xl cursor-pointer" aria-label="Previous videos">
                <ChevronLeft size={24} />
              </button>
              <button type="button" onClick={() => scrollVideos('right')} className="p-4 bg-navy dark:bg-white/15 text-white rounded-full hover:bg-[#6D28D9] dark:hover:bg-[#6D28D9] hover:text-white transition-all duration-300 shadow-xl cursor-pointer" aria-label="Next videos">
                <ChevronRight size={24} />
              </button>
            </div>
            <div className="relative">
              <div ref={scrollRef} className="flex overflow-x-auto gap-6 md:gap-8 pb-12 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {[
                  "1190279942",
                  "1190279899",
                  "1190279909",
                  "1190279925"
                ].map((videoId, idx) => (
                  <div key={idx} className="relative shrink-0 w-[85vw] sm:w-[320px] md:w-[350px] lg:w-[400px] rounded-2xl overflow-hidden aspect-[16/9] border border-navy/5 dark:border-white/5 shadow-xl bg-black transition-all duration-500 hover:-translate-y-2 snap-center">
                    <iframe 
                      src={`https://player.vimeo.com/video/${videoId}`} 
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0 absolute top-0 left-0"
                      title={`Project walkthrough video ${idx + 1}`}
                    ></iframe>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Info Boxes */}
      <Reveal>
        <section className="py-24 bg-light dark:bg-white/5 border-t border-navy/5 dark:border-white/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Clock, title: "Response Window", desc: "Every migration or Shopify development inquiry receives a structured reply within 24 business hours." },
              { icon: ShieldCheck, title: "Dedicated Focus", desc: "Scopes are reviewed carefully around catalog data, SEO preservation, and clean theme engineering." },
              { icon: MessageSquare, title: "Direct Partner", desc: "Collaborate directly with the developer planning, migrating, and testing your Shopify storefront." },
            ].map((box, i) => (
              <Reveal key={i} delay={i * 0.08} className="flex">
                <div className="w-full p-8 md:p-16 bg-white dark:bg-navy rounded-3xl space-y-6 md:space-y-8 border border-navy/5 dark:border-white/5 shadow-xl group hover:-translate-y-1.5 transition-all">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-light dark:bg-white/5 rounded-3xl flex items-center justify-center text-navy dark:text-white group-hover:bg-[#6D28D9] group-hover:text-white transition-all duration-500 shadow-sm border border-navy/5 dark:border-white/5">
                    <box.icon size={32} className="md:w-[40px] md:h-[40px]" />
                  </div>
                  <div className="space-y-3 md:space-y-4 text-center md:text-left">
                    <h3 className="text-xl md:text-2xl font-bold text-navy dark:text-white uppercase tracking-widest">{box.title}</h3>
                    <p className="text-[#475569] dark:text-white/75 text-base md:text-lg leading-relaxed font-serif italic">{box.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
    </PageWrapper>
  );
}

