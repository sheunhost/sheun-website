import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Code2, RefreshCw, CheckCircle2, Mail } from "lucide-react";
import ConfigChecker from "./ConfigChecker";
import { GmailIcon, LinkedInIcon, UpworkIcon } from "./icons/SocialIcons";
import { submitWeb3Form, isValidEmail } from "../lib/formSubmit";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribeSuccess, setIsSubscribeSuccess] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubscribing) return;

    const email = newsletterEmail.trim();
    if (!isValidEmail(email)) {
      setSubscribeError("Please enter a valid email address.");
      return;
    }

    setSubscribeError("");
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
      setNewsletterEmail("");
      setTimeout(() => setIsSubscribeSuccess(false), 6000);
    } else {
      setSubscribeError(result.message);
    }
  };

  return (
    <footer className="bg-[#101015] text-[#F9FAFB] pt-20 pb-[88px] border-t border-white/10 relative">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7C3AED] via-[#EC4899] to-[#F97316]" />

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="hidden">
          <ConfigChecker />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          {/* Company Positioning & Compact Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Sheun Hub Home">
              <img
                src="/logo.webp"
                srcSet="/logo.webp 1x, /logo-2x.webp 2x"
                alt="Sheun Hub"
                width="112"
                height="112"
                loading="lazy"
                className="h-14 w-14 rounded-full object-cover border border-white/15 shadow-lg"
              />
              <span className="text-2xl font-extrabold tracking-tight text-[#F9FAFB]">Sheun Hub</span>
            </Link>
            <p className="text-[#F9FAFB]/80 text-sm sm:text-base leading-relaxed max-w-md">
              Sheun Hub helps e-commerce businesses migrate to Shopify, build professionally developed online stores, resolve technical issues, and improve storefront performance.
            </p>

            {/* Compact Footer Newsletter */}
            <div className="p-5 rounded-2xl bg-[#16161E] border border-white/10 max-w-md space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C4B5FD]">
                <Mail size={14} className="text-[#F472B6]" />
                <span>Shopify &amp; SEO Newsletter</span>
              </div>
              <p className="text-xs text-[#F9FAFB]/75 leading-relaxed">
                Practical notes on Shopify development, technical SEO, and storefront optimization.
              </p>

              {isSubscribeSuccess ? (
                <div
                  role="status"
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-xs text-[#F9FAFB]"
                >
                  <CheckCircle2 size={16} className="text-[#C4B5FD] shrink-0" />
                  <span>Subscribed. Watch for updates from sheunhost@gmail.com.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address for Shopify newsletter
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      name="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (subscribeError) setSubscribeError("");
                      }}
                      aria-invalid={Boolean(subscribeError)}
                      placeholder="you@store.com"
                      required
                      className={`flex-1 bg-[#101015] border ${
                        subscribeError ? "border-red-400" : "border-white/15"
                      } rounded-xl px-3.5 py-2.5 text-sm text-[#F9FAFB] placeholder:text-[#F9FAFB]/50 focus:outline-none focus:border-[#7C3AED]`}
                    />
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      className="px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-xs uppercase tracking-wider transition-colors disabled:opacity-60 cursor-pointer shrink-0"
                    >
                      {isSubscribing ? "Sending..." : "Subscribe"}
                    </button>
                  </div>
                  {subscribeError && (
                    <p role="alert" className="text-red-400 text-xs">
                      {subscribeError}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                to="/apply"
                className="px-5 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Request Quote
              </Link>
              <Link
                to="/shopify-migration"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[#F9FAFB] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Migration Hub
              </Link>
            </div>
          </div>

          {/* Core Categories */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F9FAFB]/70 mb-5">Service Categories</p>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link to="/shopify-migration" className="text-[#F9FAFB]/90 hover:text-[#C4B5FD] transition-colors">Shopify Migration</Link></li>
              <li><Link to="/shopify-development" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Shopify Store Development</Link></li>
              <li><Link to="/shopify-maintenance" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Maintenance &amp; Support</Link></li>
              <li><Link to="/shopify-optimization" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">SEO &amp; Store Optimization</Link></li>
              <li><Link to="/marketing-retention" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Marketing &amp; Retention</Link></li>
              <li><Link to="/services" className="text-[#F472B6] hover:text-white transition-colors font-semibold">All Services Overview</Link></li>
            </ul>
          </div>

          {/* Migration & Offers */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F9FAFB]/70 mb-5">Migration &amp; Audits</p>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link to="/shopify-migration/woocommerce-to-shopify" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">WooCommerce to Shopify</Link></li>
              <li><Link to="/shopify-migration/wix-to-shopify" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Wix to Shopify</Link></li>
              <li><Link to="/shopify-migration/wordpress-to-shopify" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">WordPress to Shopify</Link></li>
              <li><Link to="/shopify-migration/squarespace-to-shopify" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Squarespace to Shopify</Link></li>
              <li><Link to="/shopify-migration/etsy-to-shopify" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Etsy to Shopify</Link></li>
              <li><Link to="/shopify-seo-sprint" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">48-Hr SEO Sprint</Link></li>
              <li><Link to="/shopify-store-audit" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Shopify Store Audit</Link></li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F9FAFB]/70 mb-5">Company &amp; Contact</p>
            <ul className="space-y-3 text-sm font-medium mb-6">
              <li><Link to="/portfolio" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Case Studies &amp; Work</Link></li>
              <li><Link to="/about" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">About Sheun Hub</Link></li>
              <li><Link to="/calculator" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Shopify ROI Calculator</Link></li>
              <li><Link to="/christmas-2027" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Christmas 2027 Offer</Link></li>
              <li><Link to="/blog" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Shopify Blog</Link></li>
              <li><Link to="/blog/prepare-ecommerce-store-for-2027" className="text-[#FB923C] hover:text-white transition-colors">Prepare Store for 2027</Link></li>
              <li><Link to="/blog/shopify-seo-guide" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Shopify SEO Guide</Link></li>
              <li><Link to="/blog/shopify-speed-optimization" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Speed Optimization Guide</Link></li>
              <li><Link to="/contact" className="text-[#F9FAFB]/85 hover:text-[#C4B5FD] transition-colors">Contact</Link></li>
            </ul>
            <div className="space-y-2.5 text-sm">
              <a href="mailto:sheunhost@gmail.com" className="text-[#F9FAFB]/90 hover:text-[#C4B5FD] transition-colors flex items-center gap-2.5">
                <GmailIcon className="w-4 h-4 text-[#FCA5A5]" /> sheunhost@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/sheun-hub-26b876321" target="_blank" rel="noopener noreferrer" className="text-[#F9FAFB]/90 hover:text-[#C4B5FD] transition-colors flex items-center gap-2.5">
                <LinkedInIcon className="w-4 h-4 text-[#7DD3FC]" /> LinkedIn
              </a>
              <a href="https://www.upwork.com/freelancers/~017eb19011cd354946" target="_blank" rel="noopener noreferrer" className="text-[#F9FAFB]/90 hover:text-[#C4B5FD] transition-colors flex items-center gap-2.5">
                <UpworkIcon className="w-4 h-4 text-[#4ADE80]" /> Upwork
              </a>
            </div>
          </div>
        </div>

        {/* Technical Standards Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 py-7 px-6 border-y border-white/10 bg-[#16161E] rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#7C3AED]/15 text-[#C4B5FD] border border-[#7C3AED]/30 shrink-0">
              <RefreshCw size={20} />
            </div>
            <div>
              <p className="text-[#F9FAFB] font-bold text-sm">Structured Migration Workflow</p>
              <p className="text-[#F9FAFB]/70 text-xs">301 redirect planning &amp; data validation</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#EC4899]/15 text-[#F472B6] border border-[#EC4899]/30 shrink-0">
              <Code2 size={20} />
            </div>
            <div>
              <p className="text-[#F9FAFB] font-bold text-sm">Clean Liquid Architecture</p>
              <p className="text-[#F9FAFB]/70 text-xs">Staging-tested Online Store 2.0 updates</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#F97316]/15 text-[#FB923C] border border-[#F97316]/30 shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-[#F9FAFB] font-bold text-sm">Direct Technical Communication</p>
              <p className="text-[#F9FAFB]/70 text-xs">Clear milestones from discovery to launch</p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-[#F9FAFB]/75 font-medium text-center md:text-left">
            © 2026 Sheun Hub. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#F9FAFB]/80">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/automation" className="hover:text-white transition-colors">Automation Portal</Link>
            <Link to="/automation/services" className="hover:text-white transition-colors">Automation Services</Link>
            <Link to="/automation/industries" className="hover:text-white transition-colors">Automation Industries</Link>
            <Link to="/automation/contact" className="hover:text-white transition-colors">Automation Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
