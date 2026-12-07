import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Search, 
  Zap, 
  ShoppingBag, 
  MousePointer2, 
  BarChart3, 
  FileText, 
  Video, 
  Clock, 
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Target
} from "lucide-react";
import PageWrapper from "../components/PageWrapper";
import Reveal from "../components/motion/Reveal";

const auditSections = [
  {
    title: "First Impression & UX",
    desc: "Analysis of your header, navigation hierarchy, and mobile homepage layout. I identify what confuses customers in the first 3 seconds.",
    icon: ShoppingBag
  },
  {
    title: "Product Page Optimization",
    desc: "A deep dive into your product descriptions, 'Add to Cart' visibility, image quality, and trust triggers (social proof, shipping info).",
    icon: Target
  },
  {
    title: "Checkout Friction Audit",
    desc: "Identifying bottlenecks in the cart-to-checkout flow. I look for unnecessary fields, hidden costs, or technical errors causing abandonment.",
    icon: MousePointer2
  },
  {
    title: "Technical SEO Basics",
    desc: "Checking your H1 hierarchy, image alt text, page speed, and meta titles to ensure you aren't invisible to Google.",
    icon: Search
  },
  {
    title: "Conversion Leaks",
    desc: "Reviewing your apps, pop-ups, and site speed. I find the 'clutter' that is slowing down your store and killing your revenue.",
    icon: Zap
  },
  {
    title: "Priority Action List",
    desc: "The 'Golden List'. I rank every fix by impact and effort, so you know exactly what to change first to see a lift.",
    icon: BarChart3
  }
];

const faqs = [
  {
    q: "What do I need to provide?",
    a: "Just your store URL and (optional but recommended) collaborator access to your Shopify admin. This allows me to look at your theme settings and backend configuration without needing your password."
  },
  {
    q: "When will I receive my audit?",
    a: "Your Google Doc and Loom video walkthrough will be delivered to your inbox within 48 hours of booking."
  },
  {
    q: "What happens after the audit?",
    a: "You'll have a clear roadmap. You can implement the changes yourself, hand the list to your developer, or hire me to execute the high-priority fixes for you."
  }
];

export default function ShopifyAudit() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageWrapper
      title="Shopify Store Audit & CRO Performance Analysis"
      description="Get an expert Shopify store audit, technical SEO inspection, and conversion rate analysis (CRO). 48-hour delivery with video walkthrough. Stop guessing and start scaling your store worldwide."
      keywords="shopify store audit, shopify audit service, shopify CRO expert, shopify speed optimization, shopify SEO audit, shopify store optimization, conversion rate analysis"
      canonical="/shopify-store-audit"
    >
      {/* Hero Section */}
      <section className="page-hero-padding pb-20 bg-white dark:bg-navy relative overflow-hidden">
        {/* Top Wall 3-Color Gradient Separator */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9] z-20" />

        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#6D28D9]/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#FF6B4A]/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF6B4A]/10 via-[#D946EF]/10 to-[#6D28D9]/10 text-navy dark:text-white text-sm mb-8 font-medium border border-[#D946EF]/30 shadow-sm"
            >
              <ShieldCheck size={16} className="text-[#C2410C] dark:text-[#FF8A70]" />
              <span className="text-[#A21CAF] dark:text-[#E879F9] font-bold">Practitioner-Written Audit • 48-Hour Delivery</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="page-h1 font-bold text-navy dark:text-white mb-8 tracking-tight"
            >
              Shopify Store Audit: <br />
              <span className="italic font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#8B5CF6]">Know Exactly</span> What Is Hurting Your Sales.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-navy/60 dark:text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Stop guessing why your traffic isn't converting. Get a high-impact, no-fluff teardown of your store's UX, SEO, and conversion leaks for a flat fee of $197.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href="#book"
                className="btn-shine w-full sm:w-auto px-8 py-5 rounded-2xl bg-gradient-to-r from-[#C2410C] via-[#A21CAF] to-[#6D28D9] text-white font-bold text-lg hover:opacity-95 hover:scale-105 transition-all shadow-xl shadow-[#A21CAF]/25 flex items-center justify-center gap-3 group"
              >
                Get My Audit for $197
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-sm text-[#475569] dark:text-white/75 font-medium">Limited slots available weekly</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 bg-offwhite dark:bg-navy/80 border-y border-navy/5 dark:border-white/10">
        <div className="container mx-auto px-6 max-w-6xl">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-navy dark:text-white mb-4">Is your store in one of these positions?</h2>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Traffic but No Sales",
                desc: "You're running ads or getting organic clicks, but your conversion rate is stuck below 1%. Something is breaking the trust.",
                color: "#FF6B4A"
              },
              {
                title: "The New Store Plateau",
                desc: "You just launched but aren't gaining traction. You need to know if it's the product-market fit or a technical barrier.",
                color: "#D946EF"
              },
              {
                title: "The Outdated Store",
                desc: "Your store was built 3+ years ago. It feels slow, clunky on mobile, and doesn't match modern buyer expectations.",
                color: "#6D28D9"
              }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-navy/5 dark:border-white/10 shadow-sm relative overflow-hidden h-full">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-4">{item.title}</h3>
                  <p className="text-navy/60 dark:text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-white dark:bg-navy">
        <div className="container mx-auto px-6 max-w-6xl">
          <Reveal>
            <div className="max-w-3xl mb-16">
              <h2 className="text-4xl font-bold text-navy dark:text-white mb-6">A Deep Dive Into Every Money-Making Variable.</h2>
              <p className="text-lg text-navy/60 dark:text-white/70">This isn't an automated report from a free tool. It's a manual, expert review of the 6 core pillars of your store.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {auditSections.map((section, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group">
                  <div className="w-12 h-12 rounded-2xl bg-navy/5 dark:bg-white/10 flex items-center justify-center text-navy dark:text-white mb-6 group-hover:bg-[#6D28D9] group-hover:text-white transition-colors duration-300">
                    <section.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-3">{section.title}</h3>
                  <p className="text-navy/60 dark:text-white/70 leading-relaxed text-sm">{section.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverable Section */}
      <section className="py-24 bg-navy text-white overflow-hidden relative">
        {/* Top Wall 3-Color Gradient Separator */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9] z-20" />

        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#D946EF]/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal>
                <h2 className="text-4xl md:text-5xl font-bold mb-8">The Deliverable: <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8A70] via-[#F0ABFC] to-[#A78BFA]">Actionable Clarity.</span></h2>
              </Reveal>
              <p className="text-xl text-white/80 mb-12">No 50-page PDFs of fluff. You get two high-value assets delivered in 48 hours:</p>
              
              <div className="space-y-8">
                <Reveal delay={0}>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <FileText size={24} className="text-[#FF8A70]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">The Audit Document</h3>
                      <p className="text-white/75">A Google Doc detailing every finding, categorised by 'Critical', 'Recommended', and 'Optional' with screenshots.</p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.08}>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <Video size={24} className="text-[#F0ABFC]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">The Loom Walkthrough</h3>
                      <p className="text-white/75">A 15-20 minute video where I personally navigate your store, explaining the 'why' behind the fixes.</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
            
            <Reveal delay={0.08}>
              <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-[3rem] backdrop-blur-sm relative overflow-hidden">
                {/* Pool Wall Top Rim */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />

                <h3 className="text-2xl font-bold mb-8 text-center">Why it's worth $197</h3>
                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-[#FF8A70] font-bold text-lg mb-1 block">1. One Sale Covers It</span>
                    <p className="text-sm text-white/75">If the audit fixes just one major leak that leads to one extra order per month, it pays for itself instantly.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-[#F0ABFC] font-bold text-lg mb-1 block">2. Stop Burning Ad Spend</span>
                    <p className="text-sm text-white/75">Stop sending traffic to a broken bucket. Fix the conversion leaks first, then scale your ads with confidence.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-[#A78BFA] font-bold text-lg mb-1 block">3. Years of Experience</span>
                    <p className="text-sm text-white/75">You aren't paying for an hour of my time; you're paying for the years of Shopify experience condensed into 48 hours.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white dark:bg-navy">
        <div className="container mx-auto px-6 max-w-3xl">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-navy dark:text-white">Questions? I have answers.</h2>
            </div>
          </Reveal>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="border-b border-navy/10 dark:border-white/10">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full py-6 flex items-center justify-between text-left group cursor-pointer"
                  >
                    <span className="text-lg font-bold text-navy dark:text-white group-hover:text-[#A21CAF] dark:group-hover:text-[#E879F9] transition-colors">{faq.q}</span>
                    <ChevronDown className={`text-[#475569] dark:text-white/60 transition-transform ${openFaq === i ? 'rotate-180 text-[#A21CAF] dark:text-[#E879F9]' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                    <p className="text-navy/60 dark:text-white/70 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="book" className="py-24 bg-offwhite dark:bg-navy/80">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal>
            <div className="bg-white dark:bg-white/5 p-12 md:p-20 rounded-[4rem] border border-navy/5 dark:border-white/10 shadow-2xl text-center relative overflow-hidden">
              {/* Pool Wall Top Rim */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF6B4A] via-[#D946EF] to-[#6D28D9]" />
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#D946EF]/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold text-navy dark:text-white mb-6 tracking-tight">Ready to fix your sales?</h2>
                <p className="text-xl text-navy/60 dark:text-white/70 mb-10">Book your Shopify Store Audit today for a one-time flat fee of $197.</p>
                
                <div className="flex flex-col items-center gap-6">
                  <a
                    href="/contact"
                    className="btn-shine w-full sm:w-auto px-12 py-6 rounded-2xl bg-gradient-to-r from-[#C2410C] via-[#A21CAF] to-[#6D28D9] text-white font-bold text-xl hover:opacity-95 hover:scale-105 transition-all shadow-2xl shadow-[#A21CAF]/30 flex items-center justify-center gap-3"
                  >
                    Book My Audit Now - $197
                  </a>
                  <div className="flex items-center gap-2 text-[#475569] dark:text-white/75 text-sm font-medium">
                    <Clock size={16} />
                    <span>Next delivery window: Within 48 Hours</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
